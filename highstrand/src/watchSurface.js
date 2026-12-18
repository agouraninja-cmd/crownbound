import { MeshStandardMaterial } from './shared-three.js';

// One finish per triangle. All the pieces of a joint share a single draw.
export const CLOTH = 0, PLATE = 1, HIDE = 2, EYE = 3, HORN = 4, MAIL = 5;
export const surface = new MeshStandardMaterial({ vertexColors: true });
surface.customProgramCacheKey = () => 'dragonborn';
surface.onBeforeCompile = shader => {
  const vary = 'varying vec3 vLocal; varying float vFinish; varying vec2 vDetail;\n';
  shader.vertexShader = vary + 'attribute float finish;\n' + shader.vertexShader
    .replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vFinish = finish;
      vLocal = position;
      vDetail = uv;
    `);
  shader.fragmentShader = vary + /* glsl */ `
    float stipple(vec3 p) {
      p = fract(p * vec3(.1031, .1030, .0973));
      p += dot(p, p.yxz + 33.33);
      return fract((p.x + p.y) * p.z);
    }
    // Two closest seeds in a slightly irregular lattice. The difference
    // between distances gives the creases around each raised scute.
    vec2 scutes(vec3 p, out vec3 slope) {
      vec3 cell = floor(p);
      vec3 f = fract(p);
      vec3 nearSeed = vec3(0.), nextSeed = vec3(0.);
      float a = 8., b = 8., tint = 0.;
      for (int i=0; i<8; i++) {
        vec3 c = vec3(i & 1, (i>>1) & 1, i>>2);
        float seed = stipple(cell+c);
        vec3 d = c-f + .47*(fract(seed*vec3(11.,47.,79.))-.5);
        float r = dot(d,d);
        if (r < a) {
          b = a; nextSeed = nearSeed;
          a = r; nearSeed = d; tint = seed;
        } else if (r < b) {
          b = r; nextSeed = d;
        }
      }
      slope = .18*nearSeed + .29*(nearSeed-nextSeed)*(1.-smoothstep(.0,.28,b-a));
      return vec2(b-a,tint);
    }
  ` + shader.fragmentShader
    .replace('#include <color_fragment>', /* glsl */ `
      #include <color_fragment>
      int kind = int(vFinish + .5);
      vec3 p = vLocal;
      float pixel = length(fwidth(p));
      float detail = 1.-smoothstep(.002,.011,pixel);
      float fine = 1.-smoothstep(.0004,.0035,pixel);
      float pores = (stipple(floor(p * 1350.))-.5)*fine;
      float mottling = sin(p.x*71.+sin(p.z*57.))*sin(86.*p.y+sin(p.x*49.)+p.z*38.);
      float relief = 0., gloss = .79, metal = .0;
      vec3 slope = vec3(0.);
      if (kind == ${HIDE}) {
        vec3 q = p * vec3(76.,92.,69.);
        q.y += .25*sin(q.x*1.1+q.z*.83);
        q.x += .46*q.y;
        vec2 sc = scutes(q + .11*sin(q.zxy*1.7),slope);
        slope *= detail;
        float crest = smoothstep(.0,.24,sc.x);
        float flecks = smoothstep(.55,.89,sc.y) * smoothstep(-.15,.67,mottling);
        diffuseColor.rgb *= .96+.18*mottling + detail*(.38*(sc.y-.5)+.41*(crest-.78)) + .22*pores;
        diffuseColor.rgb += vec3(.083,.046,.016)*flecks*detail;
        gloss = .50 + detail*(.21-.25*crest) + .13*pores;
      } else if (kind == ${PLATE}) {
        float grain = sin(1650.*p.y + 113.*p.z + 2.2*sin(66.*p.x));
        float wear = fine * pow(max(grain,0.),14.) * max(mottling,0.);
        relief = .00019*mottling + .00002*pores;
        diffuseColor.rgb *= .97 + .055*mottling + .19*pores + .45*wear;
        gloss = .37 + .068*mottling + .09*pores - .15*wear;
        metal = .62;
      } else if (kind == ${HORN}) {
        float stria = sin(vDetail.x*27. + 2.*sin(vDetail.y*6.));
        float ring = sin(vDetail.y*141. + .65*stria);
        diffuseColor.rgb *= .95+.07*mottling+detail*(.075*stria+.09*ring)+.12*pores;
        relief = fine*(.00007*ring+.00004*stria);
        gloss = .46;
      } else if (kind == ${EYE}) {
        vec2 iris = vDetail;
        float r = length(iris);
        float slit = length(iris * vec2(4.9,1.05));
        float light = .85 - .44*iris.y + .22*sin(atan(iris.y,iris.x)*37.+r*6.);
        diffuseColor.rgb *= (.03+.97*smoothstep(.88,1.,slit))*(1.-.94*smoothstep(.78,1.13,r))*light;
        gloss = .16;
      } else if (kind == ${MAIL}) {
        vec2 link = vDetail;
        link.x += mod(floor(link.y),2.)*.5;
        float wire = 1.-smoothstep(.05,.15,abs(length(fract(link)-.5)-.335));
        diffuseColor.rgb *= 1.+detail*(wire-.45);
        relief = .00029*wire*detail;
        metal = .36;
        gloss = .54;
      } else {
        diffuseColor.rgb *= .96+.07*mottling+.32*pores;
        relief = .00017*pores;
      }
    `)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = gloss;')
    .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = metal;')
    .replace('#include <normal_fragment_maps>', /* glsl */ `
      #include <normal_fragment_maps>
      // Surface gradient of the height field in view space, including
      // curved areas that would stretch a planar normal map.
      vec3 dx = -dFdx(vViewPosition), dy = -dFdy(vViewPosition);
      vec3 tx = cross(dy,normal), ty = cross(normal,dx);
      float det = dot(dx,tx);
      float dhx = dFdx(relief) + dot(slope,dFdx(p));
      float dhy = dFdy(relief) + dot(slope,dFdy(p));
      normal = normalize(normal - (dhx*tx+dhy*ty)/max(det,1.e-10));
    `)
    .replace('#include <opaque_fragment>', /* glsl */ `
      if (kind == ${PLATE} || kind == ${EYE} || kind == ${HIDE}) {
        // The campus has no environment map. Reflect a soft horizon in
        // world space, using the current hemisphere light even at night.
        vec3 view = normalize(vViewPosition);
        float sky = (vec4(reflect(-view,normal),0.)*viewMatrix).y;
        float rim = pow(1.-clamp(dot(normal,view),0.,1.),3.);
        float band = smoothstep(-.09,.24,sky) * (1.-.65*smoothstep(.28,.92,sky));
        float sheen = kind == ${PLATE} ? .29 + 1.78*band + 1.5*rim
          : kind == ${HIDE} ? .065 + .21*band + .54*rim : .52 + .38*band;
        outgoingLight += reflectedLight.indirectDiffuse * sheen;
      }
      #include <opaque_fragment>
    `);
};
