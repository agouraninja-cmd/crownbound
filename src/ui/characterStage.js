import * as THREE from 'three';
import { getState, heroLooks, wieldedWeapon, weaponHungUp, focusInHand, titlePath, isCrowned } from '../state/state.js';
import { armorTier } from '../state/paths.js';
import { wornGear } from '../state/gear.js';
import { buildPlayerMesh, applyLooks, setWeaponMetal } from '../player/playerMesh.js';
import { REAL_HERO } from '../player/heroLook.js';
import { hideClassic, wearRealBody } from '../player/realHero.js';
import { buildArmor } from '../player/armor.js';

// The portrait and the clips share a drawing surface, but never a pose, the
// world's actor, or its materials. Three attaches a listener to each material
// and texture it draws. A shared one would keep a closed tab's renderer alive.
function figure(scene = new THREE.Scene()) {
  const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 80);
  const rig = buildPlayerMesh();
  if (REAL_HERO) hideClassic(rig);
  scene.add(rig.group);
  const armor = buildArmor(rig);
  const copies = new Map();
  const own = (source) => {
    if (copies.has(source)) return copies.get(source);
    const copy = source.clone();
    copies.set(source, copy);
    for (const key of ['map', 'normalMap']) if (source[key]) copy[key] = own(source[key]);
    return copy;
  };
  const isolate = (root) => root.traverse((o) => {
    if (o.material) o.material = Array.isArray(o.material) ? o.material.map(own) : own(o.material);
    if (o.customDepthMaterial) o.customDepthMaterial = own(o.customDepthMaterial);
  });

  isolate(rig.group);

  function dress() {
    const look = applyLooks(rig, heroLooks());
    isolate(rig.hairdo); // applyLooks builds new hair with shared materials
    const tier = wieldedWeapon().tier ?? 0;
    rig.weaponTiers.forEach((w, i) => (w.group.visible = i === tier));
    const item = focusInHand();
    rig.slot.visible = !weaponHungUp() && !item;
    rig.back.visible = false;
    armor.set({ path: titlePath(), tier: armorTier(getState().rank), crowned: isCrowned() });
    if (armor.setMetal) {
      const worn = wornGear(getState());
      armor.setMetal(worn.armor);
      setWeaponMetal(rig, 'sword', worn.sword);
      setWeaponMetal(rig, 'mace', worn.mace);
    }
    armor.setHand(item);
    return look;
  }

  let disposed = false;
  async function loadBody() {
    const real = await wearRealBody(rig);
    if (disposed) {
      for (const m of real.meshes) {
        m.geometry.dispose();
        m.material.dispose();
      }
      real.skeleton.dispose();
    } else isolate(real.group);
  }

  function dispose() {
    disposed = true;
    rig.group.removeFromParent();
    rig.group.traverse((o) => {
      if (o.isMesh) o.geometry.dispose();
    });
    rig.real?.skeleton.dispose();
    for (const resource of copies.values()) resource.dispose();
  }

  return { scene, camera, rig, armor, dress, isolate, loadBody, dispose };
}

function portrait() {
  const model = figure();
  const { scene, rig, camera } = model;
  scene.add(new THREE.HemisphereLight(0xdfe8f2, 0x9a8460, 1.5));
  const key = new THREE.DirectionalLight(0xffe6b8, 2.6);
  key.position.set(2.2, 3.6, 3.4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfd0ff, 0.9);
  rim.position.set(-2.5, 2.2, -3);
  scene.add(rim);
  rig.arms[0].upper.rotation.set(0.06, 0, REAL_HERO ? -0.218 : -0.1);
  rig.arms[1].upper.rotation.set(REAL_HERO ? 0.068 : -0.12, 0, REAL_HERO ? 0.218 : 0.1);
  rig.arms[0].fore.rotation.x = -0.22;
  rig.arms[1].fore.rotation.x = -0.3;
  if (REAL_HERO) model.loadBody().catch(() => {});

  model.refresh = () => {
    const look = model.dress();
    rig.chest.rotation.x = look.stoop;
    rig.head.rotation.x = -0.85 * look.stoop;
    const k = Math.max(0.62, look.scale);
    camera.position.set(0, 1.12 * k, 5.1 * k);
    camera.lookAt(0, 0.92 * k, 0);
  };
  model.refresh();
  return model;
}

export function createCharacterStage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  const hero = portrait();
  const { rig, armor } = hero;
  const chestY = rig.chest.position.y;
  let turn = 0.45;
  let drag = null;
  let raf = 0;
  let last = performance.now();
  let clip = null;
  let yard = null; // the scenery is built once, on the first preview
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });

  function size() {
    const w = canvas.clientWidth || 300;
    const h = canvas.clientHeight || 420;
    const ratio = renderer.getPixelRatio();
    if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) renderer.setSize(w, h, false);
    for (const camera of [hero.camera, clip?.model?.camera]) {
      if (!camera) continue;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function frame() {
    const now = performance.now();
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    if (clip?.demo) {
      const { demo, model, progress } = clip;
      const step = Math.min(dt, demo.duration - clip.time);
      demo.update(step);
      clip.time += step;
      renderer.render(model.scene, model.camera);
      progress.value = clip.time / demo.duration;
      if (clip.time >= demo.duration) {
        clip.panel.dataset.playback = 'ended';
        return;
      }
    } else {
      if (!drag) turn += dt * 0.35;
      rig.group.rotation.y = turn;
      if (REAL_HERO) {
        const breath = Math.sin(now * 0.0016);
        rig.head.rotation.y = 0.066 * Math.sin(now * 0.00068);
        rig.head.rotation.z = 0.012 * Math.cos(now * 0.00107);
        rig.hips.rotation.y = 0.03 + 0.014 * Math.sin(now * 0.0007);
        rig.chest.rotation.y = -0.036 + 0.009 * breath;
        rig.arms[0].upper.rotation.x = 0.06 + 0.018 * breath;
        rig.arms[1].upper.rotation.x = 0.068 - 0.016 * breath;
        rig.chest.position.y = chestY + breath * 0.0028;
        rig.real?.update(dt);
      } else rig.chest.position.y = chestY + Math.sin(now / 900) * 0.006;
      renderer.render(hero.scene, hero.camera);
    }
    raf = requestAnimationFrame(frame);
  }

  function restart() {
    cancelAnimationFrame(raf);
    size();
    last = performance.now();
    frame();
  }

  function stop() {
    if (!clip) return;
    cancelAnimationFrame(raf);
    clip.demo?.dispose();
    clip.model?.dispose();
    clip = null;
    renderer.shadowMap.enabled = false;
    renderer.renderLists.dispose();
  }

  // A click can be overtaken by another click or by the tab closing, even
  // while the code for the yard or the optional detailed body is loading.
  async function play(art, panel) {
    stop();
    drag = null;
    const next = { panel, time: 0, progress: panel.querySelector('progress') };
    next.progress.value = 0;
    panel.dataset.playback = 'loading';
    clip = next;
    try {
      const [{ createArtDemo }, { buildPreviewYard }] = await Promise.all([import('./artDemo.js'), import('./previewYard.js')]);
      if (clip !== next) return;
      if (!yard) {
        yard = new THREE.Scene();
        buildPreviewYard(yard);
        // Keep the yard's material copies for the lifetime of this tab.
        hero.isolate(yard);
      }
      const model = figure(yard);
      next.model = model;
      model.dress();
      if (REAL_HERO) await model.loadBody();
      if (clip !== next) return;
      next.demo = createArtDemo({ ...model, art, depth });
      // Own the depth material too, so closing the tab releases the
      // shadow program along with every other program it compiled.
      yard.traverse((o) => {
        if (o.isMesh && o.castShadow) o.customDepthMaterial ??= depth;
      });
      renderer.shadowMap.enabled = true;
      panel.dataset.playback = 'playing';
      restart();
    } catch (error) {
      if (clip !== next) return;
      console.warn('Could not show the art', error);
      stop();
      panel.dataset.playback = 'failed';
      restart();
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (clip || e.button !== 0) return;
    drag = { x: e.clientX, turn };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (drag) turn = drag.turn + (e.clientX - drag.x) * 0.012;
  });
  const drop = () => (drag = null);
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);
  const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(restart) : null;
  resize?.observe(canvas);
  restart();

  return {
    canvas, play,
    reset() {
      stop();
      restart();
    },
    refresh() {
      hero.refresh();
      restart();
    },
    info: () => ({ triangles: renderer.info.render.triangles, worn: armor.worn(), hand: armor.hand(), weapon: rig.slot.visible }),
    dispose() {
      resize?.disconnect();
      stop();
      cancelAnimationFrame(raf);
      yard?.traverse((o) => {
        if (o.isMesh) o.geometry.dispose();
        if (o.isDirectionalLight) o.dispose();
      });
      depth.dispose();
      hero.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
