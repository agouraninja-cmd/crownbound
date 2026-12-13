import * as THREE from 'three';
import { mesh, bake } from '../meshUtils.js';

// A whiteboard on a study room's wall in the Quiet Rooms (library.js; The Tutors and the Quiet
// Rooms, 2026-12-13): a white face he writes on, in a frame of brushed metal with a tray for the
// markers along its foot. The face IS a canvas — 2048 × 1024, 2:1, a power of two — drawn on a
// CanvasTexture: the whiteboard editor (school/whiteboard.js) takes that very canvas into itself
// while he writes and gives it back, and refresh() is called once after (never every frame: a full
// upload of a 2048 × 1024 canvas is 8 MB). The face is unlit and not tone-mapped (as the classroom
// boards' slates are, board.js): a white that stays white, the same by day and by night, and ink
// that stays the colour it was written in.
//
//   createWhiteboardFace({ width = 3.2, height = 1.6, frame = true }) → {
//     group      faces +z about the face's middle, its back at z 0 (stand it against a wall)
//     canvas     the 2048 × 1024 canvas, painted a plain white with a faint sheen
//     texture    its CanvasTexture (SRGB, anisotropy 4)
//     refresh()  texture.needsUpdate = true — after the canvas has been drawn on
//     blank()    paint the canvas plain again (and refresh)
//     dispose()  free the texture, the face's geometry and material
//     width, height
//   }
//   frame: false leaves the frame and tray out of `group` (one draw call fewer): build them with
//   whiteboardFrame(width, height) into a group of the builder's own that is baked with the scenery
//   (the library bakes them with its furniture), placed where the face is.
//
//   whiteboardFrame(width, height) → a THREE.Group of plain meshes (not baked): the frame, the tray,
//     two markers and an eraser on it, in the face's frame (its back at z 0)

export const BOARD_PX = { w: 2048, h: 1024 };
const FACE_Z = 0.034; // the face stands this far out from the back, inside the frame's lip
const METAL = 0xb9bec2;
const METAL_DARK = 0x8f959a;

// the white of the board, and a sheen across it (so it reads as a board, not a hole of light)
export function paintBlank(ctx, w = BOARD_PX.w, h = BOARD_PX.h) {
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#fbfbf9';
  ctx.fillRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.42, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(232,238,244,0.28)');
  g.addColorStop(0.58, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // a breath of grey toward the edges, where the frame's lip shades it
  const v = ctx.createLinearGradient(0, 0, 0, h);
  v.addColorStop(0, 'rgba(120,128,136,0.06)');
  v.addColorStop(0.08, 'rgba(120,128,136,0)');
  v.addColorStop(0.92, 'rgba(120,128,136,0)');
  v.addColorStop(1, 'rgba(120,128,136,0.07)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);
}

export function whiteboardFrame(width = 3.2, height = 1.6) {
  const g = new THREE.Group();
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const LIP = 0.045; // the frame's width round the face
  const D = 0.05; // its depth off the wall
  // a backing panel the face is laid on, and the frame round it
  g.add(mesh(B(width + 0.02, height + 0.02, 0.025), 0xdfe2e3, { z: 0.0125, shadow: false }));
  for (const s of [-1, 1]) {
    g.add(mesh(B(width + LIP * 2, LIP, D), METAL, { y: s * (height / 2 + LIP / 2), z: D / 2 }));
    g.add(mesh(B(LIP, height, D), METAL, { x: s * (width / 2 + LIP / 2), z: D / 2 }));
  }
  // corner caps, darker
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) g.add(mesh(B(LIP + 0.01, LIP + 0.01, D + 0.01), METAL_DARK, { x: sx * (width / 2 + LIP / 2), y: sy * (height / 2 + LIP / 2), z: D / 2 }));
  // the tray along its foot, and on it two markers and an eraser
  const ty = -height / 2 - LIP - 0.02;
  g.add(mesh(B(width * 0.9, 0.02, 0.1), METAL, { y: ty, z: 0.06 }));
  g.add(mesh(B(width * 0.9, 0.028, 0.012), METAL_DARK, { y: ty + 0.012, z: 0.108 }));
  const marker = (x, cap) => {
    g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.13, 6), 0xf2f2ee, { x, y: ty + 0.024, z: 0.06, rz: Math.PI / 2, shadow: false }));
    g.add(mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 0.04, 6), cap, { x: x + 0.075, y: ty + 0.024, z: 0.06, rz: Math.PI / 2, shadow: false }));
  };
  marker(-width * 0.3, 0x1b1b1b);
  marker(-width * 0.3 + 0.2, 0x1f5fbf);
  marker(width * 0.12, 0xc0392b);
  g.add(mesh(B(0.14, 0.035, 0.055), 0x2f3a44, { x: width * 0.3, y: ty + 0.028, z: 0.06, shadow: false })); // the eraser's back
  g.add(mesh(B(0.14, 0.012, 0.055), 0xe9e6dc, { x: width * 0.3, y: ty + 0.005, z: 0.06, shadow: false })); // its felt
  return g;
}

export function createWhiteboardFace({ width = 3.2, height = 1.6, frame = true } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = BOARD_PX.w;
  canvas.height = BOARD_PX.h;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const group = new THREE.Group();
  group.name = 'whiteboard';
  if (frame) {
    const f = whiteboardFrame(width, height);
    bake(f);
    group.add(f);
  }
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  face.position.z = FACE_Z;
  face.name = 'whiteboard-face';
  group.add(face);

  const refresh = () => {
    texture.needsUpdate = true;
  };
  function blank() {
    paintBlank(ctx, canvas.width, canvas.height);
    refresh();
  }
  blank();
  return {
    group,
    face,
    canvas,
    texture,
    width,
    height,
    refresh,
    blank,
    dispose() {
      texture.dispose();
      face.geometry.dispose();
      material.dispose();
    },
  };
}
