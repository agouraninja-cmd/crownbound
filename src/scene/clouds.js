// A sheet of cumulus and a higher, wind-sheared veil. The sun, moon and
// stars are behind both. Only shade the pixels where the land leaves sky.
import * as THREE from 'three';
import { makeRng } from './noise.js';

let field;
function cloudNoise() {
  if (field) return field;
  const random = makeRng(739);
  const data = Uint8Array.from({ length: 256 * 256 }, () => random() * 256);
  field = new THREE.DataTexture(data, 256, 256, THREE.RedFormat);
  field.wrapS = field.wrapT = THREE.RepeatWrapping;
  field.magFilter = THREE.LinearFilter;
  field.minFilter = THREE.LinearMipmapLinearFilter;
  field.generateMipmaps = field.needsUpdate = true;
  return field;
}

const fragmentShader = /* glsl */ `
  uniform sampler2D field;
  uniform vec3 beam, shade, bright, topLight;
  uniform vec2 drift;
  varying vec3 ray;

  // At grazing angles the mip levels average the smallest curls away.
  float vapor(vec2 p) {
    vec2 cell = floor(p), d = fract(p);
    return texture2D(field, (cell + d*d*(3.-2.*d) + .5)/256.).r;
  }
  float bank(vec2 p) {
    const mat2 turn = mat2(1.63,1.22,-1.22,1.63);
    float n = 0., weight = .51;
    for (int i=0; i<OCTAVES; ++i) {
      n += weight * vapor(p);
      p = turn * p + vec2(39.,57.);
      weight *= .51;
    }
    return n;
  }
  void main() {
    vec3 v = normalize(ray);
    vec2 plane = v.xz / (v.y + .082);
    vec2 p = plane * 2.9 - drift + vec2(92.3,158.7);
    float n = bank(p);
    // Sample the same density toward the key light. Rims facing it scatter
    // more light, while the thick part of a bank shades its own underside.
    float ahead = .6*vapor(p+.23*beam.xz) + .4*vapor(mat2(1.63,1.22,-1.22,1.63)*(p+.14*beam.xz) + vec2(39.,57.));
    float facing = max(dot(v,beam),0.);
    float edge = 1. - smoothstep(.49,.78,n);
    float sideLight = clamp(.44+1.6*(n-ahead)+.19*beam.y,.0,1.);
    float scatter = pow(facing,9.) * edge;
    vec3 tint = mix(shade, topLight, .46*sideLight);
    tint = mix(tint, bright, clamp(.12 + .56*edge + .34*sideLight + .33*scatter,0.,1.));
    tint += bright * (scatter*.6);
    float coverage = smoothstep(.47,.735,n);
    #ifndef SIMPLE_SKY
      // Fine streaks cross gaps in the bank at a different speed.
      vec2 h = plane*vec2(.86,3.9) - drift*vec2(.37,.69);
      float veil = smoothstep(.53,.87,.63*vapor(h)+.37*vapor(h*2.7+5.));
      coverage += (1.-coverage)*.21*veil;
    #endif
    gl_FragColor = vec4(tint, .96*coverage*smoothstep(.02,.235,v.y));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function buildClouds(classic) {
  const uniforms = {
    field: { value: cloudNoise() },
    beam: { value: new THREE.Vector3() },
    drift: { value: new THREE.Vector2() },
    shade: { value: new THREE.Color() },
    bright: { value: new THREE.Color() },
    topLight: { value: new THREE.Color() },
  };
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false,
    uniforms, defines: classic ? { OCTAVES: 4, SIMPLE_SKY: 1 } : { OCTAVES: 6 },
    vertexShader: `
      varying vec3 ray;
      void main(){
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        gl_Position.z = gl_Position.w;
      }
    `,
    fragmentShader,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(365, 32, 14, 0, 2*Math.PI, 0, Math.PI/2), material);
  mesh.name = 'clouds';
  mesh.frustumCulled = false;
  mesh.renderOrder = -8;
  return {
    mesh,
    relight(look, beam) {
      uniforms.beam.value.copy(beam);
      uniforms.bright.value.copy(look.cloudLit);
      uniforms.shade.value.copy(look.cloudShade);
      uniforms.topLight.value.copy(look.cloudTop);
    },
    update(dt) {
      // Match the direction of the vegetation's wind. No sky rotation
      // around the viewer or parallax from taking a few steps on the road.
      uniforms.drift.value.x += dt * .012;
      uniforms.drift.value.y += dt * .0066;
    },
  };
}
