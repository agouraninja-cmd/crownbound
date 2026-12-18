import { C as Color, a as Attribute, a4 as Standard } from './three-CJIW60EQ.js';

// The guard's pieces share a draw for each articulated joint. Store the
// finish on the vertex, so turning a head or opening a jaw moves the scales
// with the skin and the glass eyes keep their own catchlights.
const watch = new Standard({ vertexColors: true });
watch.customProgramCacheKey = () => 'campus-watch';
watch.onBeforeCompile = shader => {
  const vary = 'varying float vFinish; varying vec3 vLocal;\n';
  shader.vertexShader = vary + 'attribute float finish;\n' +
    shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vLocal = position;
      vFinish = finish;
    `);
  shader.fragmentShader = vary + shader.fragmentShader
    .replace('#include <color_fragment>', `
      #include <color_fragment>
      bool plate = vFinish > .5 && vFinish < 1.5;
      bool hide = vFinish > 1.5 && vFinish < 2.5;
      bool eye = vFinish > 2.5;
      vec2 p = vLocal.xy + vLocal.z * vec2(.63,.31);
      float grain = sin(p.y*480. + 1.4*sin(p.x*61.));
      float closeUp = 1.-smoothstep(.002,.012,length(fwidth(p)));
      float edge = 0.;
      if (hide) {
        // A staggered row of overlapping scales, with the rim over the next row.
        vec2 cell = p * vec2(44.,58.);
        cell.x += .5*mod(floor(cell.y),2.);
        vec2 scale = fract(cell) - .5;
        edge = smoothstep(.27,.54,length(scale*vec2(.92,1.06)));
        diffuseColor.rgb *= .92 + closeUp*(.2*scale.y - .37*edge + .06*grain);
      } else if (plate) {
        diffuseColor.rgb *= .94 + .06*grain*closeUp;
      }
    `)
    .replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      roughnessFactor = plate ? .32+.08*grain*closeUp : hide ? .49+.39*edge*closeUp : eye ? .17 : .82;
    `)
    .replace('#include <metalnessmap_fragment>', `
      #include <metalnessmap_fragment>
      metalnessFactor = plate ? .57 : .0;
    `)
    .replace('#include <opaque_fragment>', `
      // Approximate the open sky reflected in beaten metal. Ambient light
      // follows the clock even under cover or with the sun behind the watch.
      if (plate || eye) {
        float rim = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight += reflectedLight.indirectDiffuse * (.47 + 2.35*rim);
      }
      #include <opaque_fragment>
    `);
};

const metal = new Set([14855506, 10202549, 5793402, 7900319, 8820382]);
export function dressWatch(root, scales, chin, brow) {
  const pigment = new Color();
  const hide = new Set([scales, chin, brow]);
  root.traverse(mesh => {
    if (!mesh.isMesh) return;
    const {color} = mesh.geometry.attributes;
    const finish = new Uint8Array(color.count);
    for (let i = 0; i < color.count; i += 3) {
      const id = pigment.fromBufferAttribute(color, i).getHex();
      const kind = metal.has(id) ? 1 : hide.has(id) ? 2 :
        (id === 16763961 || id === 2367787) ? 3 : 0;
      finish.fill(kind, i, i+3);
    }
    mesh.geometry.setAttribute('finish', new Attribute(finish, 1));
    mesh.material = watch;
  });
}
