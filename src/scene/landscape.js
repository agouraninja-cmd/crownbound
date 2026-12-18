import {
  WebGLRenderTarget, DepthTexture, OrthographicCamera, HalfFloatType,
  Scene, ShaderMaterial as Shader, Mesh, PlaneGeometry as Plane, Vector2, Vector3,
} from 'three';

// Bent shade where two surfaces meet. Work in view-space metres so a stair
// corner and the ground under a tree darken at a consistent distance.
const vertexShader = `
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
const fragmentShader = `
 varying vec2 vUv;
 uniform sampler2D imageMap, zMap;
 uniform vec2 lens,clipAt,size;
 uniform vec3 feet, up;
 vec3 viewAt(vec2 uv) {
   float d=texture2D(zMap,uv).r;
   float depth=clipAt.x/(1.-d*clipAt.y);
   return depth*vec3((2.*uv-1.)*lens,-1.);
 }
 void main(){
   vec3 rgb=texture2D(imageMap,vUv).rgb;
   vec3 hit=viewAt(vUv);
   vec3 n=normalize(cross(dFdx(hit),dFdy(hit)));
   float range=-hit.z;
   if(range<29. && range>.1) {
     float occ=0.;
     float radius=min(64.,size.y*.31/(lens.y*range));
     float start=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     vec2 dir=vec2(cos(start),sin(start));
     for(int i=0;i<12;i++){
       float t=(float(i)+.5)/12.;
       vec2 uv=vUv+dir/size*(1.6+t*t*radius);
       vec3 delta=viewAt(uv)-hit;
       float d=dot(delta,delta);
       float casting=max(0.,(dot(delta,n)-.004)*inversesqrt(.000025+d)-.076);
       occ+=casting*max(0.,1.-d*1.8);
       dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
     }
     float contact=1.-min(.55,occ*.168)*(1.-smoothstep(16.,29.,range));
     vec3 offset=hit-feet;
     float altitude=dot(offset,up);
     float r2=dot(offset,offset)-altitude*altitude;
     float shadow=exp(-max(0.,r2)*8.6)*exp(-24.*altitude*altitude);
     rgb*=contact*(1.-.51*shadow*smoothstep(.31,.9,dot(n,up)));
   }
   // Slightly cooler skylight in shadow balances the warm late-afternoon sun.
   float dark=1.-smoothstep(.03,.54,dot(rgb,vec3(.24,.66,.1)));
   rgb*=mix(vec3(.995,1.,1.01),vec3(1.16,1.22,1.31),dark);
   gl_FragColor=vec4(rgb,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }
`;
let pipeline;
function build(renderer) {
  const gl = renderer.getContext();
  if (!renderer.extensions.has("EXT_color_buffer_float")) return null;
  const samples = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES);
  const canSmooth = samples?.some(x => x >= 2);
  const screen = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const target = new WebGLRenderTarget(1, 1, {
    type: HalfFloatType,
    depthTexture: new DepthTexture(1, 1),
    samples: 0,
  });
  const params = {
    imageMap: { value: target.texture },
    zMap: { value: target.depthTexture },
    feet: { value: new Vector3() },
    up: { value: new Vector3() },
    size: { value: new Vector2() },
    lens: { value: new Vector2() },
    clipAt: { value: new Vector2() },
  };
  const quad = new Mesh(
    new Plane(2, 2),
    new Shader({ depthTest: false, depthWrite: false, vertexShader, fragmentShader, uniforms: params }),
  );
  quad.frustumCulled = false;
  screen.add(quad);
  return (scene, eye, w, h, player) => {
    // Retina and 4K screens already have dense pixels. Keep contact
    // shadows and trade the extra multisample buffer for native resolution.
    const samples = canSmooth && w * h <= 4200000 ? 2 : 0;
    if (target.samples !== samples) {
      target.dispose();
      target.samples = samples;
    }
    target.setSize(w, h);
    params.size.value.set(w, h);
    params.clipAt.value.set(eye.near, 1 - eye.near / eye.far);
    params.lens.value.set(1 / eye.projectionMatrix.elements[0], 1 / eye.projectionMatrix.elements[5]);
    renderer.setRenderTarget(target);
    renderer.render(scene, eye);
    params.feet.value.copy(player).applyMatrix4(eye.matrixWorldInverse);
    params.up.value.set(0, 1, 0).transformDirection(eye.matrixWorldInverse);
    renderer.setRenderTarget(null);
    const info = renderer.info.render;
    const { calls, triangles, points, lines } = info;
    renderer.render(screen, camera);
    Object.assign(info, { calls: calls + 1, triangles: triangles + 2, points, lines });
  };
}

export function renderLandscape(renderer, scene, camera, player) {
  const { width, height } = renderer.domElement;
  if (pipeline === undefined) pipeline = build(renderer);
  if (!pipeline || width * height > 8500000 || width * height < 1) return renderer.render(scene, camera);
  pipeline(scene, camera, width, height, player);
}
