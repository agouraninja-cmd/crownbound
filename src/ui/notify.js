// The device's own notifications, for a deed's reminder (2026-12-03, the owner:
// "Also a phone/PC notification"). A page may only ASK for them from a click
// (the Quest Board's "Remind me on this device", or the lock screen's), and
// they come only while the game is open in a tab — a closed game can send
// nothing. The game's own reminder (a toast and a chime) never needs them.

export function notifyState() {
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.permission; // 'default' | 'granted' | 'denied'
}

export async function askNotify() {
  if (notifyState() !== 'default') return notifyState();
  try {
    return await Notification.requestPermission();
  } catch {
    return notifyState();
  }
}

// Say it on the device, if allowed. `tag` keeps a reminder from being shown
// twice (a second with the same tag replaces the first). Never throws.
export function notify(title, body, tag) {
  if (notifyState() !== 'granted') return false;
  try {
    const n = new Notification(title, { body, tag, renotify: false });
    n.onclick = () => {
      window.focus();
      n.close();
    };
    return true;
  } catch {
    return false; // some phones allow notifications only from a service worker
  }
}
