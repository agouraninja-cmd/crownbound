// Device preferences: how this hand and this mouse like the game to feel.
// They live in their own localStorage slot OUTSIDE the save (the sage-key
// pattern) — the Scribe carries the chronicle between machines, not one
// machine's mouse. Unknown or missing values fall back to the config default.
import { CONFIG } from './config.js';

const FEEL_STORAGE = 'crownbound_mouse_feel';

function feelById(id) {
  return CONFIG.mouse.feels.find((f) => f.id === id);
}

let feel = feelById(localStorage.getItem(FEEL_STORAGE)) ?? feelById(CONFIG.mouse.defaultFeel);

export function mouseFeelId() {
  return feel.id;
}

// cached so the camera can ask on every mousemove without touching storage
export function mouseSens() {
  return feel.sens;
}

// the feel as a multiple of the default one — the arrow keys turn by it too
export function lookScale() {
  return feel.sens / feelById(CONFIG.mouse.defaultFeel).sens;
}

export function setMouseFeel(id) {
  const next = feelById(id);
  if (!next) return;
  feel = next;
  localStorage.setItem(FEEL_STORAGE, id);
}

// The lighting: 'rich' (The Lighting Pass — the colour grade, the sun in the haze, the baked shade where things
// meet the ground, the window glows) or 'classic' (the look before it, a little lighter on the machine). Read once
// at load — the grade is laid into the shaders and the shade painted into the world as they are built — so a
// change takes hold on the next load (settings.js reloads the page).
const LIGHTING_STORAGE = 'crownbound_lighting';
export const LIGHTINGS = ['rich', 'classic'];
const lighting = LIGHTINGS.includes(localStorage.getItem(LIGHTING_STORAGE)) ? localStorage.getItem(LIGHTING_STORAGE) : 'rich';

export function lightingId() {
  return lighting;
}

export function classicLighting() {
  return lighting === 'classic';
}

// kept for the next load; the running game is not changed
export function setLighting(id) {
  if (!LIGHTINGS.includes(id)) return;
  localStorage.setItem(LIGHTING_STORAGE, id);
}
