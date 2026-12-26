export const MILKY_WAY_VERTEX = /* glsl */ `
precision highp float;

attribute vec3 aColor;
attribute float aSize;

uniform float uPixelRatio;
uniform float uOpacity;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float dist = max(50.0, -mvPos.z);
  gl_PointSize = clamp((aSize * 4200.0 / dist) * uPixelRatio, 1.1 * uPixelRatio, 22.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
  vColor = aColor;
  vAlpha = uOpacity;
}
`;

export const MILKY_WAY_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5 || vAlpha <= 0.005) discard;
  float core = exp(-r * r * 22.0);
  float halo = exp(-r * 5.2) * 0.42;
  float intensity = core + halo;
  gl_FragColor = vec4(vColor * intensity, clamp(intensity * vAlpha * 0.65, 0.0, 1.0));
}
`;

export const SPARC_GALAXY_VERTEX = /* glsl */ `
precision highp float;

attribute float aSize;
attribute float aHubble;
attribute float aVflat;

uniform float uPixelRatio;
uniform float uOpacity;

varying vec3 vColor;
varying float vAlpha;
varying float vTilt;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float dist = max(1.0, -mvPos.z);

  gl_PointSize = clamp((aSize * 460.0 / dist) * uPixelRatio, 6.0 * uPixelRatio, 64.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;

  float t = clamp(aHubble / 11.0, 0.0, 1.0);
  vec3 cEarly = vec3(1.00, 0.82, 0.54);
  vec3 cSpiral = vec3(0.46, 0.80, 1.00);
  vec3 cDwarf = vec3(0.76, 0.56, 1.00);
  vColor = t < 0.55 ? mix(cEarly, cSpiral, t / 0.55) : mix(cSpiral, cDwarf, (t - 0.55) / 0.45);
  vAlpha = uOpacity * clamp(0.55 + aVflat / 280.0, 0.55, 1.0);
  vTilt = 0.45 + 0.55 * fract(aHubble * 0.37 + aSize * 0.71);
}
`;

export const SPARC_GALAXY_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vAlpha;
varying float vTilt;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  vec2 e = vec2(uv.x, uv.y / max(0.35, vTilt));
  float r = length(e);
  if (r > 0.5 || vAlpha <= 0.005) discard;

  float ang = atan(e.y, e.x);
  float arms = 0.52 + 0.48 * cos(ang * 2.0 + r * 18.0);
  float bulge = exp(-r * r * 52.0) * 1.4;
  float disk = exp(-r * 6.2) * arms * 0.85;

  float intensity = bulge + disk;
  vec3 col = mix(vColor, vec3(1.0, 0.95, 0.84), clamp(bulge * 0.85, 0.0, 1.0));
  gl_FragColor = vec4(col * intensity * 1.28, clamp(intensity * vAlpha, 0.0, 1.0));
}
`;
