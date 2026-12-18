import {
  B as BufferGeometry, F as Attribute, d as Mesh, ar as Phong, X as Circle, p as DoubleSide,
} from './three-CJIW60EQ.js';

// The wave texture holds two slopes, the surveyed depth of the lake, and
// wave height. Shared between all bodies of water, including the valley.
// Use the same scene lights, fog and twilight tint as the surrounding land.
const surface = /* glsl */ `
  vec2 p = vWater.xz;
  vec3 eye = normalize(cameraPosition - vWater);
  vec2 uv = p;
  float depth = 6., current = 0., turbulence = 0.;
  vec2 surge = vec2(0.);
  #ifdef VALLEY
    uv *= .042;
  #else
    bool basin = vWater.y > 0. && abs(p.x) < 4.;
    bool channel = p.x < -28. && p.y > -29. && vStream.x >= 0.;
    bool feeder = vWater.y > 10.;
    bool grotto = p.y < -44. && !feeder;
    if (basin) {
      bool lower = vWater.y < 1.;
      float count = lower ? 10. : 8.;
      float gap = 6.2831853 / count;
      float angle = floor(atan(p.x,p.y)/gap + .5) * gap;
      vec2 offset = p - vec2(sin(angle),cos(angle)) * (lower ? 2.30 : 1.13);
      float d = length(offset);
      turbulence = 1.-smoothstep(.03,.34,d);
      surge = offset / max(.02,d) * sin(22.*d - 10.*clock) * .14 * exp(-1.9*d);
      depth = lower ? .42 : .16;
    } else if (channel) {
      // From the shallow margins to the centre of the stream. The current
      // speeds up over the sill and carries the foam downstream.
      float side = clamp(abs(vStream.x-.5)*2.2,0.,1.);
      depth = .06 + .5*(1.-side*side);
      current = 1.-smoothstep(sill-2.6,sill+.34,p.x);
      turbulence = smoothstep(sill-2.6,sill-.42,p.x)*current;
      uv = vec2(-vStream.y, vStream.x*3.3);
      surge = vec2(-.21*(1.-smoothstep(.12,.52,abs(p.x-sill))),0.);
    } else if (feeder || grotto) {
      depth = feeder ? .25 : 1.2;
      turbulence = feeder ? smoothstep(-46.,-44.,p.y)*.34 : 0.;
    } else {
      depth = texture2D(waves,clamp((p+vec2(48.,45.))/vec2(40.,24.),.004,.996)).b * 3.;
      vec2 offset = p - vec2(clamp(p.x,fall.x,fall.y),fall.z);
      float d = length(offset);
      turbulence = 1.-smoothstep(.0,2.15,d);
      surge = offset / max(.04,d) * sin(d*8. - 9.*clock) * .11 * exp(-.53*d);
    }
    if (channel) uv.x += clock*.87;
    if (feeder) uv.y -= clock*1.24;
  #endif
  vec4 a = texture2D(waves, uv*vec2(.086,.127)-vec2(.012,.028)*clock);
  vec4 b = texture2D(waves, uv.yx*vec2(.193,.145)+vec2(.047,-.031)*clock);
  vec2 slopes = (a.rg-.5)*.32 + (b.gr-.5)*.14;
  float chop = .84+.24*a.a + 1.65*turbulence+.34*current;
  vec3 up = normalize(vec3(slopes.x*chop+surge.x,1.,slopes.y*chop+surge.y));
  normal = mat3(viewMatrix)*up * (eye.y < 0. ? -1. : 1.);
  float incidence = clamp(dot(eye,up),0.,1.);
  // Refraction limits the path through the water even at grazing angles.
  float path = depth * inversesqrt(.438+.562*incidence*incidence);
  diffuseColor.rgb *= mix(vec3(1.69,1.35,.97), vec3(.29,.54,.74), 1.-exp(-path*.85));
  diffuseColor.a = 1.-exp(-path*1.08);
`;

const reflection = /* glsl */ `
  vec3 ray = reflect(-eye,up);
  vec3 horizon = waterLight*vec3(.64,.77,.82);
  #ifdef USE_FOG
    horizon = fogColor;
  #endif
  vec3 sky = mix(horizon, waterLight*vec3(.15,.36,.61), smoothstep(.05,.86,ray.y));
  float foam = 0.;
  #ifndef VALLEY
    // The opposite crag interrupts the sky. Crossing the actual plane of
    // the falls gives the reflection parallax as the swimmer moves.
    float distanceToFall = (p.y-fall.z)/max(.001,-ray.z);
    vec3 hit = vWater + ray*distanceToFall;
    float north = basin || feeder || channel ? 0. : step(ray.z,-.001)*step(.0,distanceToFall);
    float crest = 15.8 + sin(hit.x*.45)*1.8 + sin(hit.x*2.)*.35;
    float hill = north*(1.-smoothstep(crest-1.,crest+1.,hit.y));
    float trees = 1.-smoothstep(.04,.23+.08*a.a,ray.y);
    vec3 bank = waterLight*mix(vec3(.026,.058,.038),vec3(.147,.144,.137),hill);
    sky = mix(sky,bank*(.67+.6*b.a),max(trees,hill));
    float mirror = smoothstep(fall.x-.4,fall.x+.52,hit.x)*(1.-smoothstep(fall.y-.52,fall.y+.4,hit.x));
    mirror *= north * step(-.4,hit.y)*(1.-smoothstep(fall.w-.3,fall.w+.1,hit.y));
    sky = mix(sky,waterLight*vec3(.61,.82,.87)*(.55+.82*a.a),mirror);
    if (grotto) sky = mix(sky,waterLight*vec3(.04,.08,.08),.9);
    if (basin) sky *= mix(.32,1.,smoothstep(.11,.32,ray.y));
    float froth = texture2D(waves,uv*.49+vec2(a.a,b.a)*.05 - vec2(.02,.18)*clock).a;
    foam = smoothstep(.43,1.2,turbulence*(.71+froth*.88+.39*(a.a+b.a-1.)));
    if (!basin && !feeder && !grotto) {
      // A narrow broken edge of wash against the sloping bank.
      float edge = depth-.055+.078*(a.a+b.a-1.);
      foam += (1.-smoothstep(.005,.051,abs(edge)))*smoothstep(.48,.84,froth)*.48;
    }
  #endif
  float fresnel = (.0204 + .9796*pow(1.-incidence,5.))*step(.0,eye.y);
  // Retain the bed in the shallows. Weight reflected light before blending
  // with the scene, so the shore still reflects at a low viewing angle.
  float alpha = mix(diffuseColor.a,1.,fresnel);
  outgoingLight = mix(outgoingLight,sky,fresnel/max(.001,alpha));
  outgoingLight = mix(outgoingLight,waterLight*vec3(.72,.87,.88),foam);
  diffuseColor.a = mix(alpha,1.,foam);
  #include <opaque_fragment>
`;

export function createWater(waves, veil, falls, stream) {
  const clock = { value: 0 };
  const uniforms = {
    waves: { value: waves }, clock, waterLight: { value: veil }, sill: { value: stream.sill },
    fall: { value: [falls.x0, falls.x1, falls.foot, falls.lip] },
  };
  function material(valley) {
    const mat = new Phong({
      color: 0x297478, specular: 0x424d50, shininess: 188,
      transparent: !valley, depthWrite: valley, side: DoubleSide,
    });
    if (valley) mat.defines = { VALLEY: 1 };
    // Thin, open surfaces have no volume to render on a second pass.
    mat.forceSinglePass = true;
    mat.customProgramCacheKey = () => valley ? 'valley-water' : 'campus-water';
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms,uniforms);
      const vary = 'varying vec3 vWater; varying vec2 vStream;\n';
      shader.vertexShader = vary + shader.vertexShader.replace('#include <project_vertex>', `
        vWater = (modelMatrix * vec4(transformed,1.)).xyz;
        vStream = uv;
        #include <project_vertex>`);
      shader.fragmentShader = vary + `
        uniform sampler2D waves;
        uniform float clock, sill;
        uniform vec3 waterLight;
        uniform vec4 fall;
      ` + shader.fragmentShader.replace('#include <normal_fragment_maps>',surface)
        .replace('#include <opaque_fragment>',reflection);
    };
    return mat;
  }
  const near = material(false);
  near.addEventListener('dispose', () => waves.dispose());
  return { near, far: material(true), clock, uniforms };
}

// Each spout follows a ballistic arc. Time runs from 0 at the stone lip to
// 1 at impact. The ribbon narrows as it accelerates, then breaks into spray.
// Both tiers and all spouts share a single indexed mesh.
export function fountain(group, water) {
  const positions = [], flow = [], index = [];
  function basin(count, height, radius, endHeight, endRadius, rim, width) {
    const pool = new Mesh(new Circle(rim, count === 10 ? 8 : 10, Math.PI/2),water.near);
    pool.rotation.x = -Math.PI/2;
    pool.position.y = endHeight;
    pool.receiveShadow = true;
    pool.renderOrder = 1;
    group.add(pool);
    const drop = height-endHeight;
    const time = Math.sqrt(2*drop/9.81);
    const velocity = (endRadius-radius)/time;
    for (let i=0; i<count; i++) {
      const angle = 2*Math.PI*i/count, x = Math.sin(angle), z = Math.cos(angle);
      for (let j=0; j<=14; j++) {
        const t = j/14, reach = radius+(endRadius-radius)*t;
        const speed = Math.hypot(velocity,9.81*t*time);
        const size = width*Math.sqrt(velocity/speed);
        for (let k=0; k<=6; k++) {
          const phase = 2*Math.PI*k/6, across = Math.cos(phase)*size;
          const rise = Math.sin(phase)*size*.55;
          const r = reach + rise*9.81*t*time/speed;
          const v = positions.length/3;
          positions.push(r*x+across*z,height-drop*t*t+rise*velocity/speed,r*z-across*x);
          flow.push(i*.217+k/6,t*time);
          if (j && k) index.push(v-8,v-1,v,v-8,v,v-7);
        }
      }
    }
  }
  basin(10,1.98,1.36,.445,2.30,3.72,.092);
  basin(8,3.10,.64,1.98,1.13,1.415,.068);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Attribute(positions,3));
  geometry.setAttribute('uv', new Attribute(flow,2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  const jets = new Phong({ color: 0xb9dce1, specular: 0xb5d5e2, shininess: 80, transparent: true, depthWrite: false });
  jets.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,water.uniforms);
    shader.vertexShader = 'varying vec2 vFlow;\n' + shader.vertexShader.replace('#include <project_vertex>', `
      vFlow = uv;
      #include <project_vertex>`);
    shader.fragmentShader = 'varying vec2 vFlow; uniform sampler2D waves; uniform float clock;\n' +
      shader.fragmentShader.replace('#include <color_fragment>', `
        float phase = texture2D(waves,vec2(vFlow.x*.14,(vFlow.y-clock)*.71)).a;
        diffuseColor.a *= .23+.62*phase;
        diffuseColor.rgb *= .58+.82*phase;
      `);
  };
  const mesh = new Mesh(geometry,jets);
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;
  group.add(mesh);
}
