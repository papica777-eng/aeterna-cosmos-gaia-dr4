// AETERNA COSMOS v3.0 — Real Gaia DR4 Stellar Photosphere, Optical Corona & Physics-Driven Confirmed Exoplanet Shaders
// ZERO fake alien city lights — confirmed NASA exoplanet appearance strictly driven by real NASA T_eq & gas/rocky class.

export const STAR_SURFACE_VERTEX = /* glsl */ `
varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vObjPos = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const STAR_SURFACE_FRAGMENT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec3 uBaseColor;
uniform float uSeed;

varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

float hash31(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
      mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x),
      f.y
    ),
    mix(
      mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
      mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm3(vec3 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    v += amp * noise3(p);
    p = p * 2.08 + vec3(11.3, 7.1, 5.7);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec3 p = vObjPos * 5.2 + vec3(uSeed * 13.7);
  float t = uTime * 0.14;

  // Multi-scale boiling plasma convection cells + granulation
  float warp = fbm3(p * 0.75 + vec3(t, -t * 0.6, t * 0.4));
  float gran = fbm3(p * 2.4 + vec3(warp * 2.2) + vec3(-t * 0.8, t * 0.5, 0.0));
  float fine = fbm3(p * 6.5 + vec3(gran * 1.4, -t * 1.2, 0.0));

  // Magnetized starspots (dark umbra) & incandescent flare faculae
  float spotField = fbm3(p * 0.85 - vec3(t * 0.12));
  float sunspot = smoothstep(0.31, 0.20, spotField);
  float facula = smoothstep(0.68, 0.86, gran * 0.65 + fine * 0.45);

  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float mu = max(dot(N, V), 0.0);
  // Physical Eddington limb darkening
  float limb = 0.24 + 0.76 * pow(mu, 0.52);
  float rimFlare = pow(1.0 - mu, 3.2) * (0.45 + 0.55 * gran);

  float hotBlue = smoothstep(0.58, 0.90, uBaseColor.b);
  vec3 coolDark = uBaseColor * vec3(0.38, 0.22, 0.14);
  vec3 hotDark = uBaseColor * vec3(0.56, 0.68, 0.92);
  vec3 darkPlasma = mix(coolDark, hotDark, hotBlue);
  vec3 hotPlasma = mix(uBaseColor * 1.28, vec3(1.0, 0.99, 0.98), 0.64);

  vec3 col = mix(darkPlasma, uBaseColor * 1.14, smoothstep(0.26, 0.74, gran));
  col = mix(col, hotPlasma, facula * 0.80);
  col = mix(col, darkPlasma * mix(0.28, 0.68, hotBlue), sunspot * (0.76 - hotBlue * 0.42));

  col = col * limb + uBaseColor * rimFlare * 0.85;
  gl_FragColor = vec4(col, 1.0);
}
`;

export const STAR_CORONA_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Camera-facing additive optical corona + radial plasma streamers + subtle anamorphic flare
export const STAR_CORONA_FRAGMENT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec3 uColor;
uniform float uIntensity;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r >= 1.0) discard;

  float edge = pow(max(0.0, 1.0 - r), 2.4);
  float ang = atan(p.y, p.x);

  float rays = 0.68 + 0.32 * noise2(vec2(ang * 7.0, r * 3.2 - uTime * 0.25))
             + 0.22 * noise2(vec2(ang * 15.0 + 3.1, r * 5.0 - uTime * 0.42));

  float innerGlow = exp(-r * 5.4) * 1.35;
  float outerCorona = exp(-r * 2.8) * rays * 0.46;
  float streak = exp(-abs(p.y) * 44.0) * exp(-abs(p.x) * 2.4) * 0.48;

  float total = (innerGlow + outerCorona + streak) * edge * uIntensity;
  vec3 col = mix(uColor, vec3(1.0, 0.98, 0.95), clamp(innerGlow * 0.65, 0.0, 1.0));
  gl_FragColor = vec4(col * total, clamp(total, 0.0, 1.0));
}
`;

export const EXOPLANET_VERTEX = /* glsl */ `
varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vObjPos = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

// Physics-Driven NASA Confirmed Exoplanet Shader
// Driven strictly by real NASA equilibrium temperature uTeqK (Kelvin) and uIsGasGiant (0 or 1).
// ZERO fictional city lights or invented biospheres.
export const EXOPLANET_FRAGMENT = /* glsl */ `
precision highp float;

uniform vec3 uStarPos;
uniform vec3 uStarColor;
uniform float uTime;
uniform float uSeed;
uniform float uTeqK;
uniform float uIsGasGiant;

varying vec3 vObjPos;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

float hash31(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
      mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x),
      f.y
    ),
    mix(
      mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
      mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm3(vec3 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    v += amp * noise3(p);
    p = p * 2.04 + vec3(9.2, 4.7, 6.3);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uStarPos - vPosWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float ndotl = dot(N, L);
  float day = smoothstep(-0.14, 0.22, ndotl);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);

  vec3 p = vObjPos * 3.4 + vec3(uSeed * 17.3);
  vec3 surf = vec3(0.45);
  vec3 emissive = vec3(0.0);
  vec3 atmoCol = vec3(0.32, 0.58, 0.92);
  float atmoStrength = 0.45;
  float specMask = 0.0;

  if (uIsGasGiant > 0.5) {
    // Confirmed Gas Giant: banded atmosphere parameterized by NASA T_eq (Sudarsky class)
    float turb = fbm3(p * 1.6 + vec3(uTime * 0.015, 0.0, 0.0));
    float lat = vObjPos.y * 9.5 + turb * 2.2;
    float bands = 0.5 + 0.5 * sin(lat);
    float hotFactor = clamp((uTeqK - 120.0) / 650.0, 0.0, 1.0);
    vec3 cold1 = vec3(0.56, 0.72, 0.88);
    vec3 cold2 = vec3(0.24, 0.36, 0.54);
    vec3 warm1 = vec3(0.84, 0.68, 0.48);
    vec3 warm2 = vec3(0.42, 0.28, 0.20);
    vec3 b1 = mix(cold1, warm1, hotFactor);
    vec3 b2 = mix(cold2, warm2, hotFactor);
    surf = mix(b2, b1, bands) * (0.86 + 0.28 * turb);
    atmoCol = mix(vec3(0.42, 0.72, 1.0), vec3(0.92, 0.74, 0.46), hotFactor);
    atmoStrength = 0.55;
  } else if (uTeqK >= 1000.0) {
    // Ultra-hot molten magma super-Earth (e.g. 55 Cancri e at 1958 K, JWST 2024)
    float h = fbm3(p * 1.5);
    float cracks = smoothstep(0.54, 0.42, abs(fbm3(p * 2.7) - 0.5) * 2.0);
    float dayHeat = 0.45 + 0.55 * day;
    surf = mix(vec3(0.08, 0.06, 0.06), vec3(0.22, 0.14, 0.11), h);
    emissive = vec3(1.55, 0.38, 0.05) * pow(cracks, 2.0) * dayHeat * (0.78 + 0.22 * sin(uTime * 1.2 + h * 8.0));
    atmoCol = vec3(1.0, 0.44, 0.14);
    atmoStrength = 0.62;
  } else if (uTeqK >= 320.0) {
    // Hot bare / arid rocky exoplanet (e.g. TRAPPIST-1 b 400 K, c 342 K, Proxima d 360 K, LHS 1140 c 422 K)
    float rego = fbm3(p * 2.1);
    float crater = fbm3(p * 5.2);
    surf = mix(vec3(0.24, 0.18, 0.15), vec3(0.56, 0.44, 0.34), rego * 0.7 + crater * 0.3);
    atmoCol = vec3(0.85, 0.56, 0.35);
    atmoStrength = 0.14;
  } else if (uTeqK >= 220.0) {
    // Temperate habitable-zone rocky / icy-ocean candidate (e.g. TRAPPIST-1 d/e, Proxima b 234 K, LHS 1140 b 226 K)
    float cont = fbm3(p * 1.2);
    float detail = fbm3(p * 3.8);
    float ocean = smoothstep(0.52, 0.46, cont);
    // Ice fraction increases physically as T_eq approaches 220 K (e.g. LHS 1140 b snowball with substellar liquid eye)
    float coldFrac = clamp((270.0 - uTeqK) / 55.0, 0.0, 1.0);
    float iceLat = smoothstep(0.78 - coldFrac * 0.42, 0.92 - coldFrac * 0.32, abs(vObjPos.y) + detail * 0.16);
    vec3 rockCol = mix(vec3(0.28, 0.25, 0.21), vec3(0.48, 0.42, 0.34), detail);
    vec3 seaCol = mix(vec3(0.03, 0.14, 0.30), vec3(0.07, 0.28, 0.48), detail);
    surf = mix(rockCol, seaCol, ocean);
    surf = mix(surf, vec3(0.86, 0.92, 0.98), iceLat);
    float clouds = smoothstep(0.54, 0.78, fbm3(vObjPos * 3.8 + vec3(uTime * 0.02, uSeed * 5.0, 0.0)));
    surf = mix(surf, vec3(0.95, 0.97, 1.0), clouds * 0.58);
    specMask = ocean * (1.0 - iceLat) * (1.0 - clouds * 0.8);
    atmoCol = vec3(0.28, 0.62, 1.0);
    atmoStrength = 0.64;
  } else {
    // Cold cryogenic ice/rock world (e.g. TRAPPIST-1 f 219 K, g 199 K, h 173 K)
    float ice = fbm3(p * 2.2);
    float ridges = smoothstep(0.45, 0.56, abs(fbm3(p * 4.6) - 0.5) * 2.0);
    surf = mix(vec3(0.26, 0.34, 0.44), vec3(0.80, 0.88, 0.95), ice * 0.72 + ridges * 0.28);
    specMask = 0.28;
    atmoCol = vec3(0.42, 0.76, 0.96);
    atmoStrength = 0.24;
  }

  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 46.0) * specMask * day * 0.52;
  vec3 lit = surf * uStarColor * (0.04 + max(ndotl, 0.0) * 1.25) + uStarColor * spec + emissive;
  lit += atmoCol * fresnel * (0.18 + 0.82 * day) * atmoStrength;

  gl_FragColor = vec4(lit, 1.0);
}
`;
