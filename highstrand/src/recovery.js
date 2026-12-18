import { enroll, recover, session } from "./account.js";

function message(error) {
  return error.status ? error.message : "Couldn’t connect. Check your connection and try again.";
}

// Use the same account dialog in the game and journal. Codes are displayed
// only at creation and never kept in a URL or browser storage.
export function offerRecovery() {
  return new Promise(resolve => {
    const dialog = document.createElement("dialog");
    dialog.id = "recovery-dialog";
    dialog.setAttribute("aria-labelledby", "recovery-heading");
    dialog.innerHTML = `
      <h2 id="recovery-heading">Save a recovery code</h2>
      <p>Use this code to find your username or reset your password. Anyone with the code can access your journal. Keep it in a password manager.</p>
      <p role="alert"></p>
      <button data-enroll>Generate code</button>
      <button data-dismiss>Later</button>`;
    const generate = dialog.querySelector("[data-enroll]");
    const close = dialog.querySelector("[data-dismiss]");
    const note = dialog.querySelector("p");
    if (session().hasRecovery) {
      note.append(" Generating a new code will cancel your previous one.");
      generate.textContent = "Replace code";
      close.textContent = "Cancel";
    }
    close.onclick = () => dialog.close();
    dialog.oncancel = event => { if (close.disabled) event.preventDefault(); };
    dialog.onclose = () => { dialog.remove(); resolve(); };
    generate.onclick = async () => {
      generate.disabled = close.disabled = true;
      const alert = dialog.querySelector('[role="alert"]');
      alert.textContent = "";
      try {
        const code = await enroll();
        const field = document.createElement("input");
        field.readOnly = true;
        field.value = code;
        field.setAttribute("aria-label", "Recovery code");
        note.textContent = "Save this code now. It won’t be shown again.";
        note.after(field);
        generate.textContent = "Copy code";
        generate.onclick = async () => {
          field.select();
          try {
            await navigator.clipboard.writeText(code);
            generate.textContent = "Copied";
          } catch { alert.textContent = "Select and copy the code above."; }
        };
        close.textContent = "I’ve saved it";
      } catch (error) { alert.textContent = message(error); }
      generate.disabled = close.disabled = false;
    };
    document.body.append(dialog);
    dialog.showModal();
  });
}

export function forgot(show, login) {
  show("Find your account", "Enter the recovery code you saved. If you’re signed in elsewhere, generate one under Account & saves or Journal → Account.");
  const form = document.createElement("form");
  form.innerHTML = `
    <label>Recovery code<input name="code" required autocomplete="off" autocapitalize="characters"
      spellcheck="false" maxlength="64" placeholder="XXXX-XXXX-…"></label>
    <div role="alert"></div>
    <button type="submit">Find username</button>
    <button type="button">Back to login</button>
    <small>Without a code or a signed-in device, check saved passwords in your browser or the Passwords app. We can’t decrypt your journal for you.</small>`;
  document.querySelector("#account-gate nav").before(form);
  form.querySelector('[type="button"]').onclick = () => login();
  form.elements.code.focus();
  form.onsubmit = async event => {
    event.preventDefault();
    const status = form.querySelector('[role="alert"]');
    status.textContent = "Checking code…";
    for (const field of form.elements) field.disabled = true;
    try {
      const account = await recover(form.elements.code.value);
      show("Your username is " + account.name, "Sign in with your password or choose a new one.", {
        "Log in": () => login(account.name),
        "Reset password": () => changePassword(account, show, login),
      });
    } catch (error) {
      status.textContent = message(error);
      for (const field of form.elements) field.disabled = false;
    }
  };
}

function changePassword(account, show, login) {
  show("Reset password", "This signs you out on all devices and uses up this recovery code. Your journal and saves will stay intact.");
  const form = document.createElement("form");
  form.innerHTML = `
    <label>New password<input type="password" name="password" autocomplete="new-password" required minlength="12" maxlength="256"></label>
    <small>Use at least 12 characters.</small>
    <label>Confirm password<input type="password" name="confirm" autocomplete="new-password" required></label>
    <div role="alert"></div>
    <button type="submit">Save new password</button>
    <button type="button">Cancel</button>`;
  document.querySelector("#account-gate nav").before(form);
  form.querySelector('[type="button"]').onclick = () => login(account.name);
  form.onsubmit = async event => {
    event.preventDefault();
    const status = form.querySelector('[role="alert"]');
    const fields = form.elements;
    if (fields.password.value !== fields.confirm.value) {
      status.textContent = "The passwords don’t match.";
      return;
    }
    for (const field of fields) field.disabled = true;
    status.textContent = "Updating password…";
    try {
      await account.reset(fields.password.value);
      login(account.name, "Password updated. Log in to save a new recovery code.");
    } catch (error) {
      status.textContent = message(error);
      for (const field of fields) field.disabled = false;
    }
  };
}
