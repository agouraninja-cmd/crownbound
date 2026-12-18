import * as THREE from 'three';
import { lampLit } from './lamplight.js';

// Roughness, metalness and fuzz at a grazing angle, stored in three bytes per
// vertex. The wardrobe duplicates vertices at dye seams, including the tiny
// boundaries between lashes, corneas and pupils.
const wool = [226, 0, 40], leather = [145, 0, 4], hair = [128, 0, 25];
const eye = [48, 0, 0], flesh = [148, 0, 3], bronze = [85, 158, 0];
const finishes = {
  skin: flesh, hand: flesh, eye, white: eye, dark: eye, hair, brow: hair, beard: hair,
  belt: leather, shoe: leather, linen: [207, 0, 25], bronze, trim: bronze,
};

export function tailor(geometry, slots, dyes, joints, look) {
  const { position: p, color, skinIndex, uv } = geometry.attributes;
  const surface = new Uint8Array(p.count * 3);
  const fabrics = dyes.map(name => finishes[name] ?? wool);
  const sleeve = look.sleeve && new THREE.Color(look.sleeve);
  const brass = look.brass === 'leg' ? 'shin1' : look.brass === 'arm' ? 'fore0' : '';
  const limb = joints.indexOf(brass);
  const coat = dyes.indexOf('cloth'), apron = dyes.indexOf('apron');
  const hand = dyes.indexOf('hand'), hose = dyes.indexOf('hose');
  const orderTrim = { wizard: 0xeeb543, dragic: 0x9269c2, meric: 0xb3cd84 }[look.order];
  const trim = orderTrim && new THREE.Color(orderTrim);
  const hood = dyes.indexOf('hood'), chest = joints.indexOf('chest');
  const isSleeve = joints.map(j => /^(upper|fore)/.test(j));
  const working = look.trade === 'smith' || look.trade === 'apprentice';
  for (let i = 0; i < p.count; i++) {
    const slot = slots[i], joint = skinIndex.getX(i);
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let finish = fabrics[slot];
    if (slot === apron && (working || look.trade === 'artificer')) finish = leather;
    if (trim && slot === hood && joint === chest && uv.getY(i) < .81) {
      // Metallic thread follows the lower, pleated edge of the mantle.
      color.setXYZ(i, trim.r, trim.g, trim.b);
      finish = bronze;
    } else if (joint === limb && (slot === hand || slot === hose)) {
      // The articulated elbow/ankle also has a brass shell under the gear.
      // Leave the hand exposed. Brass gets a brushed, darker cuff.
      const shade = .76 + .22 * Math.cos(y * 95);
      color.setXYZ(i, .65 * shade, .34 * shade, .075 * shade);
      finish = bronze;
    } else if (sleeve && slot === coat && isSleeve[joint]) {
      color.setXYZ(i, sleeve.r, sleeve.g, sleeve.b);
    } else if (working && (slot === apron || slot === hand || slot === coat)) {
      // Soot at the forge browns the bib and rolled sleeves. Keep the
      // worn pale streaks through the center where the leather bends.
      const soot = Math.max(0, Math.min(1, (.99-y)*2 + .25 + .14*Math.sin(73*x+11*y)));
      const k = (z > 0 ? .4 : .19) * soot;
      color.setXYZ(i, color.getX(i)*(1-k), color.getY(i)*(1-k*1.12), color.getZ(i)*(1-k*1.25));
    }
    if (finish === leather && slot === apron && uv.getX(i) < .25) uv.setX(i, uv.getX(i) + .25);
    surface[i*3] = finish[0];
    surface[i*3+1] = finish[1];
    surface[i*3+2] = finish[2];
  }
  geometry.setAttribute('finish', new THREE.BufferAttribute(surface, 3, true));
}

function surfaceShader(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute vec3 finish;\nvarying vec3 vFinish;')
    .replace('#include <color_vertex>', '#include <color_vertex>\nvFinish = finish;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vFinish;')
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFinish.r;')
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.g;')
    // Relief from the wool, leather grain and combed locks in the sampled
    // atlas. It naturally recedes with the texture's mip levels.
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    float grain = dot(sampledDiffuseColor.rgb, vec3(0.27, 0.59, 0.14));
    vec2 relief = vec2(dFdx(grain), dFdy(grain));
    normal = normalize(normal - vec3(relief, 0.0) * vFinish.b * 1.9);`)
    .replace('#include <opaque_fragment>', `
    float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
    outgoingLight += totalDiffuse * vFinish.b * (edge * edge * 3.0);
    #include <opaque_fragment>`);
}

// The street lights and all the people share the same map. Keep a single
// material across both the named cast and the changing close-up models.
let fabric;
export function finishFigure(skin) {
  if (!skin?.geometry.attributes.finish) return;
  if (!fabric) {
    fabric = new THREE.MeshStandardMaterial({
      name: 'townsfolk', map: skin.material.map, vertexColors: true, side: THREE.DoubleSide,
    });
    fabric.onBeforeCompile = surfaceShader;
    fabric.customProgramCacheKey = () => 'martia-fabric';
    lampLit(fabric);
  }
  if (skin.material !== fabric) {
    skin.material.dispose();
    skin.material = fabric;
  }
}
