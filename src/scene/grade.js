import * as THREE from 'three';
import { classicLighting } from '../state/prefs.js';

// The look laid over the whole picture, with no pass of its own: what every
// fragment does on its way to the screen. Two things, both patched into
// three's own shader chunks when this module is first imported (sky.js does,
// so it is in place before any material is compiled):
//
// 1. THE GRADE. Every renderer in the game, and every bench, draws with
//    three's Neutral tone mapping (it keeps the palette's hues as painted).
//    The grade is laid in at the end of it: a little more colour in what is
//    muted (wood, thatch, dirt), a gentle S-curve in the middle tones (deeper
//    shade, clearer light — the toe and the top left where they were, so a
//    dark night stays exactly as dark), and the shade a breath cooler, the
//    light a breath warmer. It works in display space (gamma 2.2), so the fog,
//    which three mixes in after the tone mapping, is graded the same way.
//
// 2. THE SUN IN THE HAZE. The fog was one colour every way. The sky is
//    washed in the sun's glow on the sun's side (sky.js paints the dome so),
//    and now the haze is too: looking toward a low sun the far hills fade into
//    gold, looking away into the plain haze. sky.js says where the sun is and
//    how strongly it glows (setFogSun); a material three did not make (a
//    ShaderMaterial with fog) has no such uniform, reads zero, and fogs as
//    before.
//
// Cost: a few arithmetic operations a fragment. No light, no pass, no texture.

// ---------- the grade ----------
// (tune here; each is a share, 0 = off)
const VIBRANCE = 0.04; // more colour in the muted, little in the vivid (the grass is vivid already)
const CONTRAST = 0.105; // the S-curve's strength in the middle tones
const SPLIT = 0.56; //    the cool shade / warm light, at the strength written below

const GRADE = /* glsl */ `
vec3 gradeDisplay( vec3 c ) {
	c = clamp( c, 0.0, 1.0 );
	float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
	float hi = max( c.r, max( c.g, c.b ) );
	float lo = min( c.r, min( c.g, c.b ) );
	c = clamp( mix( vec3( l ), c, 1.0 + ${VIBRANCE.toFixed(3)} * ( 1.0 - ( hi - lo ) ) ), 0.0, 1.0 );
	// the S-curve, faded out below 0.08 and above 0.9: blacks and whites stay put
	vec3 s = clamp( 0.5 + ( c - 0.5 ) * ${(1 + CONTRAST).toFixed(3)}, 0.0, 1.0 );
	vec3 w = smoothstep( 0.08, 0.32, c ) * ( 1.0 - smoothstep( 0.82, 0.98, c ) );
	c = mix( c, s, w );
	l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
	float shade = smoothstep( 0.04, 0.2, l ) * ( 1.0 - smoothstep( 0.2, 0.5, l ) );
	float light = smoothstep( 0.5, 0.8, l ) * ( 1.0 - smoothstep( 0.9, 1.0, l ) );
	c += ${SPLIT.toFixed(3)} * ( shade * vec3( -0.006, 0.0, 0.014 ) + light * vec3( 0.014, 0.006, -0.01 ) );
	return clamp( c, 0.0, 1.0 );
}
`;

const NEUTRAL = 'vec3 NeutralToneMapping( vec3 color ) {';
const chunks = THREE.ShaderChunk;
if (!classicLighting() && !chunks.tonemapping_pars_fragment.includes('gradeDisplay')) { // (the classic lighting, Settings: none of it)
  if (!chunks.tonemapping_pars_fragment.includes(NEUTRAL)) throw new Error('grade.js: three no longer writes NeutralToneMapping as expected');
  chunks.tonemapping_pars_fragment =
    chunks.tonemapping_pars_fragment.replace(NEUTRAL, `${GRADE}vec3 paintedNeutral( vec3 color ) {`) +
    /* glsl */ `
vec3 NeutralToneMapping( vec3 color ) {
	vec3 c = max( paintedNeutral( color ), 0.0 );
	return pow( gradeDisplay( pow( c, vec3( 1.0 / 2.2 ) ) ), vec3( 2.2 ) );
}
`;

  // ---------- the sun in the haze ----------
  chunks.fog_pars_vertex += '\n#ifdef USE_FOG\n\tvarying vec3 vFogWay;\n#endif';
  // the way from the eye to this point, in the world's axes (the view's turn undone)
  chunks.fog_vertex += '\n#ifdef USE_FOG\n\tvFogWay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;\n#endif';
  chunks.fog_pars_fragment += '\n#ifdef USE_FOG\n\tvarying vec3 vFogWay;\n\tuniform vec3 fogSunWay;\n\tuniform vec4 fogSunGlow;\n#endif';
  const MIX = 'gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );';
  if (!chunks.fog_fragment.includes(MIX)) throw new Error('grade.js: three no longer mixes its fog as expected');
  // The tint is worked out only where the haze reaches (fogFactor > 0: beyond the fog's start). Nearer, the mix
  // leaves the colour exactly as it was (x·1 + y·0), so skipping it there changes no pixel, and the tint's second
  // grade cost the city's streets some 10–20 ms a frame (RULINGS R43, WEIGHT: in SwiftShader, alternated frame by
  // frame in one page with the tint worked out everywhere again, by day the Strip's south end 18 ms, the South
  // Gate 17, its north end 12; at night 12 to 21; the pictures byte-identical).
  chunks.fog_fragment = chunks.fog_fragment.replace(
    MIX,
    /* glsl */ `if ( fogFactor > 0.0 ) {
		vec3 fogTint = fogColor;
		float fogToSun = max( dot( normalize( vFogWay + vec3( 0.0, 1e-5, 0.0 ) ), fogSunWay ), 0.0 );
		// Fog and sky must use the same colour space. The rich lighting
		// target is linear. The direct path has already encoded its output.
		vec3 glow = fogSunGlow.rgb;
		#ifdef TONE_MAPPING
			glow = sRGBTransferOETF( vec4( glow, 1.0 ) ).rgb;
		#endif
		fogTint = mix( fogTint, glow, fogToSun * fogToSun * fogToSun * fogSunGlow.a );
		#ifdef TONE_MAPPING
			fogTint = gradeDisplay( fogTint );
		#endif
		gl_FragColor.rgb = mix( gl_FragColor.rgb, fogTint, fogFactor );
	}`
  );
}

// The sun's way and glow, shared by every material three makes: a typed array
// is handed on by reference when three copies a material's uniforms, so
// writing these two arrays reaches every one of them.
const SUN_WAY = new Float32Array(3);
const SUN_GLOW = new Float32Array(4); // the linear colour of the glow and its strength
for (const lib of Object.values(THREE.ShaderLib)) {
  if (classicLighting() || !lib.uniforms?.fogColor) continue;
  lib.uniforms.fogSunWay = { value: SUN_WAY };
  lib.uniforms.fogSunGlow = { value: SUN_GLOW };
}

// way: unit vector toward the sun (world axes); colour: the glow (a THREE.Color in the working
// space, as the sky's look keeps it); strength: 0 none … 1 the haze turned wholly to the glow toward the sun
export function setFogSun(way, colour, strength) {
  SUN_WAY[0] = way.x;
  SUN_WAY[1] = way.y;
  SUN_WAY[2] = way.z;
  SUN_GLOW[0] = colour.r;
  SUN_GLOW[1] = colour.g;
  SUN_GLOW[2] = colour.b;
  SUN_GLOW[3] = strength;
}
