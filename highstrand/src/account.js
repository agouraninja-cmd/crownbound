// Only the active tab keeps the session token and the key to the encrypted saves.
const api = "https://crownbound-saves-6b229c.clever-oasis-3882.chatgpt.site/v1/";
const sessionKey = "crownbound:session";
const text = new TextEncoder();
const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
const errors = {
  401: "Your session ended. Log in again.",
  409: "That username is taken. Try another or log in.",
  413: "Your save is too large. Download a backup from Account & saves.",
  429: "Too many attempts. Please try again in ten minutes.",
};
async function request(action, fields, keepalive = false) {
  const body = JSON.stringify(fields);
  const res = await fetch(api + action, {
    method: "POST", body, credentials: "omit", referrerPolicy: "no-referrer",
    keepalive: keepalive && body.length < 64000, signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) {
    const message = action === "login" && res.status === 401 ? "Incorrect username or password." : errors[res.status];
    throw Object.assign(new Error(message || "The save service is unavailable."), { status: res.status });
  }
  return res.json();
}

export async function authenticate(action, username, password) {
  const name = username.trim().toLowerCase();
  const salt = action === "create" ? hex(crypto.getRandomValues(new Uint8Array(32))) : (await request("salt", { name })).salt;
  const secret = await crypto.subtle.importKey("raw", text.encode(password), "PBKDF2", false, ["deriveBits"]);
  const material = await crypto.subtle.deriveBits({
    name: "PBKDF2", hash: "SHA-256", salt: text.encode("Crownbound:" + name + ":" + salt), iterations: 600000,
  }, secret, 256);
  // Domain separation keeps the login proof independent of the encryption key.
  const kdf = await crypto.subtle.importKey("raw", material, "HKDF", false, ["deriveBits"]);
  const derive = async purpose => new Uint8Array(await crypto.subtle.deriveBits({
    name: "HKDF", hash: "SHA-256", salt: text.encode(salt), info: text.encode(purpose),
  }, kdf, 256));
  const proof = hex(await derive("login"));
  const { token } = await request(action, { name, salt, proof });
  const session = { name, token, key: Array.from(await derive("saves")) };
  sessionStorage.setItem(sessionKey, JSON.stringify(session));
  return session;
}
export const session = () => JSON.parse(sessionStorage.getItem(sessionKey));
export const forget = () => sessionStorage.removeItem(sessionKey);
export async function logout() {
  const current = session();
  forget();
  if (current) await request("logout", { token: current.token }, true).catch(() => {});
}

export const saveKey = world => world === "test" ? "crownbound_test_save" : "crownbound_save";
export function guestData(world) {
  const key = saveKey(world);
  if (!localStorage.getItem(key)) return null;
  const data = { [key]: localStorage.getItem(key) };
  for (const name of Object.keys(localStorage)) {
    if (name.startsWith(key + "_classic_") || (world === "test" && name === "crownbound_test_clock")) {
      data[name] = localStorage.getItem(name);
    }
  }
  return data;
}

async function cipher(user, world) {
  const key = await crypto.subtle.importKey("raw", new Uint8Array(user.key), "AES-GCM", false, ["encrypt","decrypt"]);
  const params = (iv, id) => ({ name: "AES-GCM", iv, additionalData: text.encode(user.name + ":" + world + ":" + id) });
  return {
    async seal(json, id) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const bytes = new Uint8Array(await crypto.subtle.encrypt(params(iv, id), key, text.encode(json)));
      let raw = String.fromCharCode(...iv);
      for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
      return btoa(raw);
    },
    async open(encrypted, id) {
      const bytes = Uint8Array.from(atob(encrypted), c => c.charCodeAt(0));
      const plain = await crypto.subtle.decrypt(params(bytes.slice(0, 12), id), key, bytes.slice(12));
      return JSON.parse(new TextDecoder().decode(plain));
    },
  };
}

const pendingKey = (user, world) => "crownbound:unsynced:" + user.name + ":" + world;
export async function loadWorld(user, world) {
  const { token } = user;
  const remote = await request("load", { token, world });
  const crypt = await cipher(user, world);
  const data = remote.encrypted ? await crypt.open(remote.encrypted, remote.revision) : null;
  const key = pendingKey(user, world);
  const pending = JSON.parse(localStorage.getItem(key));
  if (!pending || pending.id === remote.revision) {
    if (pending) localStorage.removeItem(key);
    return { data, base: remote.revision, crypt };
  }
  return {
    data, base: remote.revision, crypt,
    device: await crypt.open(pending.encrypted, pending.id),
    conflict: pending.base !== remote.revision && (!pending.sending || pending.sending !== remote.revision),
  };
}

export let saves = globalThis.localStorage;
export let accountInfo = null;
export let mainSave = null;
function notify(message, warning = false) {
  accountInfo.message = message;
  const line = document.querySelector("[data-account-status]");
  if (line) line.textContent = message;
  const alert = document.getElementById("account-warning");
  alert.hidden = !warning;
  alert.textContent = warning ? message : "";
}

export function connect(user, world, slot, data, main) {
  const key = pendingKey(user, world);
  const { token } = user;
  accountInfo = { player: user.name, message: "Connected" };
  mainSave = main;
  let base = slot.base;
  let latest, sending, timer, flight, stopped;
  let queued = Promise.resolve();

  // Encrypt immediately and retain interrupted writes across reloads. Serialize the
  // uploads so each new revision is compared against the last acknowledged one.
  function cache(record) {
    try {
      localStorage.setItem(key, JSON.stringify(record));
    } catch { notify("Browser storage is full. Keep this page open until sync finishes.", true); }
  }
  function schedule(ms) {
    if (!timer && !stopped) timer = setTimeout(() => flush(), ms);
  }
  function changed() {
    const json = JSON.stringify(data);
    const id = crypto.randomUUID();
    queued = queued.then(async () => {
      const encrypted = await slot.crypt.seal(json, id);
      latest = { base, id, encrypted, sending };
      cache(latest);
      if (!stopped) {
        notify("Saving…");
        schedule(600);
      }
    }).catch(() => {
      stopped = true;
      notify("Couldn’t encrypt progress. Download a backup in Account & saves.", true);
    });
  }
  async function send(leaving) {
    while (true) {
      await queued;
      if (stopped) return false;
      if (!latest) break;
      const snapshot = latest;
      sending = snapshot.id;
      try {
        const result = await request("save", { token, world, base, id: snapshot.id, encrypted: snapshot.encrypted }, leaving);
        if (result.revision !== snapshot.id) throw new Error();
      } catch (error) {
        if (error.status === 409 || error.status === 401) {
          stopped = true;
          notify(error.status === 409 ? "Another session saved this world. Reload to choose your save." : errors[401], true);
        } else if (error.status === 413) {
          notify(errors[413], true);
        } else {
          notify("Account sync interrupted. Retrying…", true);
          schedule(10000);
        }
        return false;
      }
      base = sending;
      sending = null;
      if (latest === snapshot) {
        latest = null;
        if (JSON.parse(localStorage.getItem(key))?.id === base) localStorage.removeItem(key);
      } else {
        latest.base = base;
        latest.sending = null;
        cache(latest);
      }
    }
    notify("Saved to your account");
    return true;
  }
  function flush(leaving = false) {
    clearTimeout(timer);
    timer = null;
    if (!flight) flight = send(leaving).finally(() => { flight = null; });
    return flight;
  }

  saves = {
    getItem: name => data[name] ?? null,
    setItem(name, value) {
      if (data[name] === value) return;
      data[name] = value;
      changed();
    },
    removeItem(name) { delete data[name]; changed(); },
    flush,
  };
  window.addEventListener("online", () => flush());
  window.addEventListener("pagehide", () => flush(true));
  document.addEventListener("visibilitychange", () => { if (document.hidden) flush(true); });
}
