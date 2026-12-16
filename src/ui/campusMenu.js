// A campus interaction owns the keys until its dialog has been dismissed.
// Use text nodes even for names from the player's save.
export function campusMenu({ kicker = 'Highstrand University', title, body, choices = [], close = 'Leave' }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'highstrand-menu';
  const add = (parent, tag, value, cls) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = value;
    parent.append(el);
    return el;
  };
  add(dialog, 'small', kicker);
  add(dialog, 'h2', title);
  if (body) add(dialog, 'p', body);
  const list = add(dialog, 'div', '', 'highstrand-options');
  return new Promise((resolve) => {
    const finish = (id) => {
      dialog.close();
      dialog.remove();
      resolve(id);
    };
    for (const choice of choices) {
      const button = add(list, 'button', choice.label);
      button.dataset.choice = choice.id;
      if (choice.hint) add(button, 'span', choice.hint);
      button.disabled = !!choice.disabled;
      button.onclick = () => finish(choice.id);
    }
    add(dialog, 'button', close, 'highstrand-close').onclick = () => finish(null);
    dialog.oncancel = (e) => {
      e.preventDefault();
      finish(null);
    };
    dialog.onkeydown = (e) => e.stopPropagation();
    document.body.append(dialog);
    dialog.showModal();
  });
}
