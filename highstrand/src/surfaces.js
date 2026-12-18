import { a as BufferAttribute, a4 as Standard } from "./three-CJIW60EQ.js";

// The same walking surface is used on the terrain and on the built terraces.
export const pavement = `
    vec2 grid=p*.308;
    vec2 groutNormal=vec2(0.);
    if(detail>.001){
      // Trace the depression twice. Use the final height for self-shading.
      float h0=texture2D(u_pavingHeight,grid).r;
      if(h0>.0001) {
        vec2 ray=slide*(.019*detail);
        vec2 q=grid+ray*(h0-.52);
        float h1=texture2D(u_pavingHeight,q).r;
        grid+=ray*(mix(h0,h1,.81)-.52);
        float h2=texture2D(u_pavingHeight,grid).r;
        // Recessed joints collect dark grit. Smooth the edges at a
        // distance so the relief does not shimmer as the camera moves.
        float wear = max(.06, fwidth(h2));
        mineralShade=mix(.43,1.05,smoothstep(.26-wear,.58+wear,h2));
      }
      groutNormal=slopeOf(u_pavingNormal,grid);
      scanSlope=vec3(groutNormal.x,0.,groutNormal.y)*1.08;
      mineralShade*=clamp(1.-.18*groutNormal.y-.12*groutNormal.x,.77,1.16);
    }
    texel=texture2D(u_paving,grid).rgb / vec3(.421,.387,.344);
    vec3 weather=texture2D(u_paving,p.yx*.052).rgb;
    float patina = smoothstep(.25,.52,weather.g);
    texel *= mix(vec3(.76,.79,.74),vec3(1.13,1.08,1.02),patina);
    strength=ground?.9:.81;
    relief=.058;
`;

// Infer the direction of generic beams and furniture from each flat face.
// Larger panels carry joint lines. Hand-built steps supply exact grain axes.
function classify(geo) {
  if (geo.attributes.craft) return;
  const { position, color } = geo.attributes;
  const a = position.array,
    info = new Uint8Array(position.count * 2);
  for (let v = 0; v < position.count; v += 3) {
    const r = color.getX(v),
      g = color.getY(v),
      b = color.getZ(v);
    if (r < 0.018 || r > g * 5.65 || r < g * 1.83 || g < b * 1.29 || g > 0.34) continue;
    const i = v * 3;
    const x = Math.max(a[i], a[i + 3], a[i + 6]) - Math.min(a[i], a[i + 3], a[i + 6]);
    const y = Math.max(a[i + 1], a[i + 4], a[i + 7]) - Math.min(a[i + 1], a[i + 4], a[i + 7]);
    const z = Math.max(a[i + 2], a[i + 5], a[i + 8]) - Math.min(a[i + 2], a[i + 5], a[i + 8]);
    const size = Math.max(x, y, z);
    if (size < 0.102) continue;
    const broad = x + y + z - size > 0.56;
    const axis = broad && y > 0.8 ? 2 : x === size ? 1 : y === size ? 2 : 3;
    let key =
      (Math.min(a[i], a[i + 3], a[i + 6]) * 151 +
        Math.min(a[i + 1], a[i + 4], a[i + 7]) * 123 +
        Math.min(a[i + 2], a[i + 5], a[i + 8]) * 89) &
      255;
    for (let j = v * 2; j < v * 2 + 6; j += 2) {
      info[j] = axis + (broad ? 3 : 0);
      info[j + 1] = key;
    }
  }
  const ranges = geo.userData.courses || [];
  for (let i = 0; i < ranges.length; i += 3) {
    for (let v = ranges[i] * 2; v < ranges[i + 1] * 2; v += 2) {
      info[v] = ranges[i + 2];
      info[v + 1] = 0;
    }
  }
  geo.setAttribute("craft", new BufferAttribute(info, 2));
}
const vary = `
  varying float vTrim;
  varying vec3 vStonePos, vStoneAxis, vBeam;
  varying vec2 vCraft;
`;
const uniforms = `
  uniform sampler2D u_grain,u_grainNormal,u_quarry,u_quarryNormal;
  uniform sampler2D u_paving,u_pavingNormal,u_pavingHeight,u_slate,u_slateNormal;
  uniform sampler2D u_blocks,u_blockNormal,u_blockHeight;
  float sawHash(float x) {return fract(sin(x*63.36+5.28)*6751.91);}
`;
const body =
  `
  vec3 axis=abs(normalize(vStoneAxis));
  bool top=axis.y>.72;
  bool xSide=axis.x>axis.z;
  vec2 p=top ? vStonePos.xz : vec2(xSide?vStonePos.z:vStonePos.x,vStonePos.y);
  float detail=1.-smoothstep(9.,42.,length(vViewPosition));
  vec3 look=normalize(cameraPosition-vStonePos);
  vec2 slide=(top?look.xz:(xSide?look.zy:look.xy))/max(.44,abs(dot(look,normalize(vStoneAxis))));
  vec3 base=diffuseColor.rgb;
  vec3 texel=vec3(1.),scanSlope=vec3(0.);
  float relief=.052, mineralShade=1., strength=.85, finishRough=.85;
  float kind=vCraft.x;
  const bool ground=false;
  bool rail=kind>8.5&&kind<10.5;
  bool timber=(kind>.5&&kind<6.5)||rail;
  bool block=kind>6.5&&kind<7.5;
  bool plain=base.b>base.r*1.03 || base.g>base.r*1.01 || base.b<base.g*.13;
  if(timber){
    vec3 dir=normalize(vBeam);
    vec3 across=cross(vStoneAxis,dir);
    float side=length(across);
    across/=max(.01,side);
    float s=dot(vStonePos,across),t=dot(vStonePos,dir);
    bool panel=kind>3.5&&!rail;
    float cutWidth=.208;
    float plank=floor(s/cutWidth);
    float part=panel?sawHash(plank):vCraft.y/255.;
    float angle=(part-.5)*.033;
    vec2 plane=vec2(s+angle*t,t);
    float seam=0., bevel=0.;
    if(panel){
      float gap=fract(s/cutWidth);
      float dist=min(gap,1.-gap)*cutWidth;
      float blur=clamp(fwidth(s)*.67,.0015,.039);
      float resolvable=.004/max(.004,blur);
      seam=(1.-smoothstep(.002-blur,.005+blur,dist))*resolvable;
      bevel=(1.-smoothstep(.001,.009+blur,dist))*sign(gap-.5)*resolvable;
    }
    vec2 uv=plane*vec2(1.12,.51)+vec2(part*4.2,part*2.11);
    vec2 du=dFdx(plane)*vec2(1.12,.51),dv=dFdy(plane)*vec2(1.12,.51);
    vec3 raw=textureGrad(u_grain,uv,du,dv).rgb;
    vec3 woodNormal=textureGrad(u_grainNormal,uv,du,dv).xyz;
    vec2 slope=woodNormal.z>.1?(woodNormal.xy*2.-1.)/max(.62,woodNormal.z*2.-1.):vec2(0.);
    if(raw.r>.001) {
      float fiber=clamp(dot(raw,vec3(1.21,2.32,1.04)),.53,1.64);
      float pores=sin(330.*s+12.*raw.g+2.1*sin(t*3.6+part*11.));
      float fleck=1.-smoothstep(.002,.016,fwidth(s));
      float age=texture2D(u_grain,uv*.33).r;
      float hue=(part-.5)*.24;
      texel=vec3(fiber)*vec3(.98+hue*.36,1.04+hue,1.12+hue*1.45)*
        (.78+.83*age+.046*pores*fleck);
      texel=mix(vec3(1.),texel,.95);
    }
    scanSlope=across*(slope.x*1.13+bevel*.85)+dir*slope.y;
    mineralShade=(1.-.72*seam)*clamp(1.+slope.y*.19-slope.x*.21+bevel*.24,.72,1.23);
    if(side<.2) {
      // Saw cuts expose the growth rings on the ends of beams.
      float rings=length(p-vec2(part,.26)*.3)+.028*raw.g;
      texel*=.87+.1*sin(rings*333.)*(1.-smoothstep(.003,.012,fwidth(rings)));
      scanSlope=vec3(0.);
    }
    strength=.98;
    diffuseColor.rgb*=vec3(1.13,1.17,1.19);
    finishRough=clamp(.56+(1.-raw.r*3.)*.24+seam*.35,.43,.83);
  }else if(kind>10.5){
    finishRough=.29;
    diffuseColor.rgb*=1.15;
    texel=vec3(1.);
  }else if(block){
    // Close joints show the dark mineral bedding behind the physical stones.
    vec2 uv=p*.2505;
    vec3 distant=texture2D(u_blocks,uv).rgb/vec3(.53,.47,.367);
    vec3 mortar=texture2D(u_quarry,p*.8).rgb/vec3(.61,.53,.43);
    float closeWall=1.-smoothstep(12.,19.,length(vViewPosition));
    texel=mix(distant,mortar,closeWall);
    mineralShade=mix(1.,.35,closeWall);
    strength=.89;
  }else if(kind>7.5||(!plain&&vTrim<.78)){
    // Cornices, window reveals and cap stones are cut from one piece.
    vec2 uv=p*.83;
    texel=texture2D(u_quarry,uv).rgb/vec3(.606,.529,.433);
    vec2 cut=slopeOf(u_quarryNormal,uv)*.74;
    scanSlope=top?vec3(cut.x,0.,cut.y):xSide?vec3(0.,cut.yx):vec3(cut,0.);
    strength=kind>7.5?.88:.62*vTrim+.13;
    if(kind>7.5)mineralShade=mix(.74,1.,smoothstep(12.,19.,length(vViewPosition)));
    if(plain)strength*=.32;
  }else if(axis.y>.27 && axis.y<.95 && vStoneAxis.y>.0) {
    vec2 plane = xSide?vStonePos.zy:vStonePos.xy;
    plane.y/=max(.38,length(axis.xz));
    texel=texture2D(u_slate,plane*.32).rgb/vec3(.565,.525,.46);
    vec2 cut=slopeOf(u_slateNormal,plane*.32)*.72;
    scanSlope=xSide?vec3(0.,cut.yx):vec3(cut,0.);
  }else if(plain){
    strength=.0;
    finishRough=.62;
  }else if(top){
` +
  pavement +
  `
  }else{
    vec3 stone=vec3(p*.29,1.);
    if(detail>.001) {
      stone=stoneOffset(u_blockHeight,stone.xy,slide,detail*.025);
      vec2 slope=slopeOf(u_blockNormal,stone.xy);
      scanSlope=xSide?vec3(0.,slope.yx):vec3(slope,0.);
      mineralShade=stone.z*clamp(1.+.24*slope.y-.12*slope.x,.74,1.2);
    }
    texel=texture2D(u_blocks,stone.xy).rgb/vec3(.53,.47,.367);
    strength=.83;
  }
  if(dot(texel,vec3(1.))<.001)texel=vec3(1.);
  float height=dot(texel,vec3(.27,.58,.15));
  diffuseColor.rgb*=mix(vec3(1.),clamp(texel*mix(vec3(1.),texel,.57),vec3(.27),vec3(1.84)),strength*(.64+.36*detail));
  diffuseColor.rgb*=mix(1.,mineralShade,strength*(.55+.45*detail));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.25,.65,.10))),.094);
`;

const builds = new WeakMap();
export function dressArchitecture(mesh, maps, helpers, normalCode) {
  classify(mesh.geometry);
  const original = mesh.material;
  if (!builds.has(original)) {
    const mat = new Standard({
      color: original.color,
      vertexColors: true,
      flatShading: original.flatShading,
      side: original.side,
      roughness: 0.9,
    });
    mat.customProgramCacheKey = () => "highstrand-workshop";
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, maps);
      shader.vertexShader =
        vary +
        "attribute vec2 craft; attribute float surfaceWeight;\n" +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          `
          vTrim=surfaceWeight;
          vStonePos=(modelMatrix*vec4(transformed,1.)).xyz;
          vStoneAxis=normalize(mat3(modelMatrix)*objectNormal);
          vCraft=craft;
          float grainAxis=mod(craft.x-1.,3.);
          vBeam=mat3(modelMatrix)*(grainAxis<.5?vec3(1,0,0):grainAxis<1.5?vec3(0,1,0):vec3(0,0,1));
          if(craft.x>8.5&&craft.x<10.5)vBeam=mat3(modelMatrix)*vec3(1.,craft.x<9.5?.5:-.5,0.);
          #include <project_vertex>`,
        );
      shader.fragmentShader =
        vary +
        uniforms +
        helpers +
        shader.fragmentShader
          .replace("#include <color_fragment>", "#include <color_fragment>\n" + body)
          .replace(
            "#include <metalnessmap_fragment>",
            "#include <metalnessmap_fragment>\n if(kind>10.5)metalnessFactor=.37;",
          )
          .replace(
            "#include <roughnessmap_fragment>",
            "#include <roughnessmap_fragment>\n roughnessFactor=finishRough;",
          )
          .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + normalCode);
    };
    builds.set(original, mat);
  }
  mesh.material = builds.get(original);
}
