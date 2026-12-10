import * as THREE from 'three';
import { CONFIG } from '../state/config.js';
import { daylight } from '../scene/daylight.js';
import { smoothstep } from '../scene/meshUtils.js';

// How much of the hand lantern's light the hour calls for: 1 at the blue hour
// and all night, 0 by the end of the golden hour. Pure, so a test can ask it
// of any sun height. `full` and `gone` are degrees of the sun over the horizon
// (sky.js LOOKS — the same rows the day is painted from).
export function lanternShare(sunAlt, cfg = CONFIG.lantern) {
  return 1 - smoothstep(sunAlt, cfg.full, cfg.gone);
}

// The lantern hung on the figure (playerMesh.js) and the one warm light that
// follows it. The light is added to the scene only once he owns it, and it
// never casts a shadow. By day it fades to nothing; L shutters it altogether.
export function createCarriedLantern(scene, player) {
  const L = CONFIG.lantern;
  const model = player.mesh.lantern;
  const flame = model.getObjectByName('flame');
  const glow = model.getObjectByName('glow');
  const at = new THREE.Vector3();
  let light = null;
  let owned = false;
  let lit = true;
  let flicker = 0;

  function ensure() {
    if (light) return;
    light = new THREE.PointLight(L.color, 0, L.distance, L.decay);
    light.castShadow = false;
    light.name = 'hand-lantern';
    scene.add(light);
  }

  function update(dt) {
    flicker += dt;
    const asleep = player.mode === 'sleep' || player.lie01 > 0.55;
    const doused = player.mode === 'swim' || player.swimming;
    const show = owned && !asleep && !doused;
    model.visible = show;
    const share = lit && show ? lanternShare(daylight.sunAlt) : 0;
    const flare = share > 0 ? 1 + Math.sin(flicker * 9.5) * 0.06 + Math.sin(flicker * 23) * 0.04 : 1;
    flame.visible = !!(lit && show);
    if (flame.visible) flame.scale.setScalar(0.85 + 0.2 * Math.sin(flicker * 14));
    glow.visible = share > 0.04;
    glow.material.opacity = 0.62 * share * (share > 0 ? flare : 1);
    if (!light) return;
    if (share > 0.01) {
      flame.updateWorldMatrix(true, false);
      light.position.copy(at.setFromMatrixPosition(flame.matrixWorld));
      light.intensity = L.intensity * share * flare;
    } else {
      light.intensity = 0;
    }
  }

  return {
    get light() {
      return light;
    },
    update,
    setOwned(v) {
      owned = !!v;
      if (owned) ensure();
      update(0);
    },
    setLit(v) {
      lit = !!v;
      update(0);
    },
    state() {
      const p = player.pos;
      return {
        owned,
        lit,
        share: lanternShare(daylight.sunAlt),
        intensity: light?.intensity ?? 0,
        visible: model.visible,
        hasLight: !!light,
        castShadow: light ? light.castShadow : null,
        distance: light?.distance ?? null,
        x: light?.position.x ?? null,
        y: light?.position.y ?? null,
        z: light?.position.z ?? null,
        near: light ? Math.hypot(light.position.x - p.x, light.position.z - p.z) : null,
      };
    },
  };
}
