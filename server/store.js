// Where the accounts are kept (server/accounts.js): a key and its text, and
// nothing cleverer. Three places it can be, one way of asking:
//
//   get(key)                  → the text, or null
//   set(key, value, { ttl })  ttl in seconds: gone by itself after that
//   setnx(key, value)         set only if nothing is there → true if it was set
//   del(key)
//   kind                      'memory' | 'file' | 'upstash'
//
//   memoryStore()   a Map. Lost when the server restarts: for the check script,
//                   and the fallback when nothing else is set up.
//   fileStore(dir)  a file a key under `dir`: a laptop, or a host with a disk
//                   that stays (ACCOUNT_DATA_DIR).
//   upstashStore()  an Upstash Redis database over its REST API — plain fetch,
//                   no package. Render's free plan keeps no disk between
//                   restarts, so this is where a hosted game's accounts live
//                   (UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN).
//
// Every value is a string; whoever keeps JSON here does the parsing.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export function memoryStore({ now = Date.now } = {}) {
  const map = new Map(); // key → { v, x }: the value and the moment it lapses (or null)
  const live = (key) => {
    const e = map.get(key);
    if (!e) return null;
    if (e.x !== null && now() >= e.x) {
      map.delete(key);
      return null;
    }
    return e;
  };
  return {
    kind: 'memory',
    async get(key) {
      return live(key)?.v ?? null;
    },
    async set(key, value, { ttl } = {}) {
      map.set(key, { v: String(value), x: ttl ? now() + ttl * 1000 : null });
    },
    async setnx(key, value) {
      if (live(key)) return false;
      map.set(key, { v: String(value), x: null });
      return true;
    },
    async del(key) {
      map.delete(key);
    },
    size: () => map.size,
  };
}

// A key as a file's name: nothing in it a file system reads as a path (an
// email has dots, and ".." must never be a name), and never too long for one.
function fileName(key) {
  const safe = encodeURIComponent(key).replace(/[.*'()!~]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  if (safe.length <= 180) return safe;
  return `${safe.slice(0, 120)}~${crypto.createHash('sha256').update(key).digest('hex').slice(0, 32)}`;
}

export function fileStore(dir, { now = Date.now } = {}) {
  // the folder is made once; if it cannot be, every asking says so (and nothing is thrown unheard)
  const made = fs.mkdir(dir, { recursive: true }).then(
    () => null,
    (err) => err
  );
  const ready = async () => {
    const err = await made;
    if (err) throw err;
  };
  const at = (key) => path.join(dir, fileName(key));

  // the file holds the value and the moment it lapses, side by side
  async function read(key) {
    await ready();
    let text;
    try {
      text = await fs.readFile(at(key), 'utf8');
    } catch (err) {
      if (err.code === 'ENOENT') return null;
      throw err;
    }
    let e;
    try {
      e = JSON.parse(text);
    } catch {
      return null; // a file cut short by a crash is no value at all
    }
    if (e.x !== null && now() >= e.x) {
      await fs.rm(at(key), { force: true });
      return null;
    }
    return e;
  }

  // written whole or not at all: a file beside it first, then moved over
  async function temp(value, ttl) {
    await ready();
    const tmp = path.join(dir, `.${crypto.randomBytes(8).toString('hex')}.tmp`);
    await fs.writeFile(tmp, JSON.stringify({ v: String(value), x: ttl ? now() + ttl * 1000 : null }));
    return tmp;
  }

  return {
    kind: 'file',
    dir,
    async get(key) {
      return (await read(key))?.v ?? null;
    },
    async set(key, value, { ttl } = {}) {
      const tmp = await temp(value, ttl);
      await fs.rename(tmp, at(key));
    },
    async setnx(key, value) {
      if (await read(key)) return false; // (a lapsed one is swept away by the reading)
      const tmp = await temp(value);
      try {
        // a link fails if the name is taken: two askers at once, and only one is told yes
        await fs.link(tmp, at(key));
        return true;
      } catch (err) {
        if (err.code === 'EEXIST') return false;
        // a disk that makes no links: an exclusive write does the same, a little less tidily
        try {
          await fs.writeFile(at(key), await fs.readFile(tmp), { flag: 'wx' });
          return true;
        } catch (err2) {
          if (err2.code === 'EEXIST') return false;
          throw err2;
        }
      } finally {
        await fs.rm(tmp, { force: true });
      }
    },
    async del(key) {
      await ready();
      await fs.rm(at(key), { force: true });
    },
  };
}

// Upstash's REST API: the Redis command as a JSON list, POSTed to the
// database's own address under its token; the answer is { result } or { error }.
export function upstashStore({ url, token, fetchImpl = (...a) => fetch(...a), timeoutMs = 10_000 }) {
  const base = String(url).replace(/\/+$/, '');
  async function command(...parts) {
    const res = await fetchImpl(base, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify(parts),
      signal: AbortSignal.timeout(timeoutMs), // (a call that hangs would hold that player's every later write behind it)
    });
    let json = null;
    try {
      json = await res.json();
    } catch {
      // told below, by its status
    }
    if (!res.ok || !json || json.error) throw new Error(`upstash ${parts[0]} failed (${res.status}): ${json?.error ?? 'no answer'}`);
    return json.result;
  }
  return {
    kind: 'upstash',
    async get(key) {
      const r = await command('GET', key);
      return r === null || r === undefined ? null : String(r);
    },
    async set(key, value, { ttl } = {}) {
      await command('SET', key, String(value), ...(ttl ? ['EX', Math.max(1, Math.round(ttl))] : []));
    },
    async setnx(key, value) {
      return (await command('SET', key, String(value), 'NX')) !== null; // null: something was there
    },
    async del(key) {
      await command('DEL', key);
    },
  };
}

// The store the server's environment asks for. With nothing set it is memory:
// it works, and forgets every account when the server restarts — server.js
// says so loudly (`kind === 'memory'`).
export function storeFromEnv(env = process.env, { fetchImpl } = {}) {
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    return upstashStore({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN, ...(fetchImpl ? { fetchImpl } : {}) });
  }
  if (env.ACCOUNT_DATA_DIR) return fileStore(env.ACCOUNT_DATA_DIR);
  return memoryStore();
}
