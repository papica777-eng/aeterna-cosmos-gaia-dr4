export const GAIA_STARS_VERTEX = /* glsl */ `
precision highp float;

attribute vec3 aPos;    // Normalized Int16 [-1, 1] (signed-sqrt packed)
attribute vec3 aVel;    // Normalized Int8  [-1, 1] (km/s / 120)
attribute vec4 aProps;  // Normalized Uint8 [0, 1]: x=bp_rp, y=abs_mg, z=app_g, w=flags

uniform float uMaxPc;
uniform float uVelMax;
uniform float uTimeYears;
uniform float uPixelRatio;
uniform float uOpacity;
uniform float uBrightness;
uniform float uSpectralFilter; // -1.0 = all, 0..7 = spectral class, 9.0 = wide binaries only

varying vec3 vColor;
varying float vAlpha;
varying float vSpike;

vec3 planckColorFromBpRp(float bpRp) {
  // Accurate Gaia BP-RP -> Planckian blackbody RGB
  float t = clamp((bpRp + 0.45) / 4.25, 0.0, 1.0);
  vec3 cOB = vec3(0.56, 0.74, 1.00); // Electric sapphire O/B
  vec3 cA  = vec3(0.86, 0.92, 1.00); // Diamond white A
  vec3 cF  = vec3(1.00, 0.97, 0.91); // Crisp warm white F
  vec3 cG  = vec3(1.00, 0.88, 0.65); // Solar gold G
  vec3 cK  = vec3(1.00, 0.67, 0.36); // Amber K
  vec3 cM  = vec3(1.00, 0.40, 0.24); // Ruby M-dwarf

  if (t < 0.14) return mix(cOB, cA, t / 0.14);
  if (t < 0.28) return mix(cA, cF, (t - 0.14) / 0.14);
  if (t < 0.42) return mix(cF, cG, (t - 0.28) / 0.14);
  if (t < 0.64) return mix(cG, cK, (t - 0.42) / 0.22);
  return mix(cK, cM, (t - 0.64) / 0.36);
}

void main() {
  float flagsRaw = floor(aProps.w * 255.0 + 0.5);
  float specClass = floor(flagsRaw / 16.0);
  float isBinary = mod(floor(flagsRaw / 4.0), 2.0);

  // Spectral / Wide-binary filter
  if (uSpectralFilter >= 0.0) {
    if (uSpectralFilter > 8.5) {
      if (isBinary < 0.5) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
    } else if (abs(specClass - uSpectralFilter) > 0.25) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
  }

  // Unpack signed-sqrt galactic Cartesian position (parsecs)
  vec3 posPc = sign(aPos) * aPos * aPos * uMaxPc;

  // Apply real 3D proper motion time-warp (1 km/s = 1.022712e-6 pc/yr)
  vec3 velKms = aVel * uVelMax;
  posPc += velKms * uTimeYears * 1.022712e-6;

  vec4 mvPosition = modelViewMatrix * vec4(posPc, 1.0);
  float camDist = max(0.05, -mvPosition.z);

  float bpRp = aProps.x * 5.6 - 0.6;
  float absMg = aProps.y * 22.0 - 6.0;

  // Physical luminosity scaling — crisp jewel-like optical stars without additive whiteout
  float lumFactor = clamp((11.5 - absMg) / 14.0, 0.04, 1.25);
  float size = (0.85 + lumFactor * 3.4) * (24.0 / pow(camDist + 5.0, 0.72));

  // Highlight wide binaries slightly when filtered
  if (uSpectralFilter > 8.5) {
    size *= 1.85;
  }

  gl_PointSize = clamp(size * uPixelRatio, 0.85 * uPixelRatio, 26.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPosition;

  vColor = planckColorFromBpRp(bpRp);
  float hotBoost = smoothstep(2.0, -2.5, absMg);
  vColor = mix(vColor, vec3(1.0), hotBoost * 0.22);

  float distFade = clamp(1.05 - camDist / 1100.0, 0.10, 1.0);
  vAlpha = clamp((0.04 + pow(lumFactor, 1.65) * 0.58) * distFade * uOpacity * uBrightness, 0.0, 0.85);
  vSpike = smoothstep(8.0 * uPixelRatio, 18.0 * uPixelRatio, gl_PointSize) * smoothstep(3.5, -1.5, absMg);
}
`;

export const GAIA_STARS_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vAlpha;
varying float vSpike;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) discard;

  // Optical Airy-disk core + controlled atmospheric/bloom halo
  float core = exp(-r * r * 68.0);
  float halo = exp(-r * 8.5) * 0.24;

  // Subtle 4-point JWST/Hubble optical diffraction spikes on luminous giants
  float spike = 0.0;
  if (vSpike > 0.02) {
    float sx = exp(-abs(uv.y) * 48.0) * exp(-abs(uv.x) * 4.5);
    float sy = exp(-abs(uv.x) * 48.0) * exp(-abs(uv.y) * 4.5);
    spike = (sx + sy) * 0.36 * vSpike;
  }

  float intensity = core + halo + spike;
  vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.72, 0.0, 1.0));
  gl_FragColor = vec4(col * intensity, clamp(intensity * vAlpha, 0.0, 1.0));
}
`;
