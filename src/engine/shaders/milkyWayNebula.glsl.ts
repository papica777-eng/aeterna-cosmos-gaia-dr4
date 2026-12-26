export const SPARC_GALAXY_VERTEX = /* glsl */ `
precision highp float;

attribute float aSize;
attribute float aHubble;
attribute float aVflat;

uniform float uPixelRatio;
uniform float uOpacity;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float dist = max(1.0, -mvPos.z);

  gl_PointSize = clamp((aSize * 280.0 / dist) * uPixelRatio, 4.0 * uPixelRatio, 44.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;

  // Color-code by Hubble morphological type: early S0/Sa gold -> Sc/Sd cyan-blue -> Im/BCD violet-blue
  float t = clamp(aHubble / 11.0, 0.0, 1.0);
  vec3 cEarly = vec3(1.00, 0.82, 0.52);
  vec3 cSpiral = vec3(0.48, 0.82, 1.00);
  vec3 cDwarf = vec3(0.76, 0.56, 1.00);
  vColor = t < 0.55 ? mix(cEarly, cSpiral, t / 0.55) : mix(cSpiral, cDwarf, (t - 0.55) / 0.45);
  vAlpha = uOpacity * clamp(0.45 + aVflat / 320.0, 0.45, 1.0);
}
`;

export const SPARC_GALAXY_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5 || vAlpha <= 0.005) discard;

  // Spiral disk + bright galactic bulge
  float ang = atan(uv.y, uv.x);
  float arms = 0.65 + 0.35 * cos(ang * 2.0 + r * 14.0);
  float bulge = exp(-r * r * 48.0);
  float disk = exp(-r * 6.5) * arms * 0.72;

  float intensity = bulge + disk;
  vec3 col = mix(vColor, vec3(1.0, 0.96, 0.88), clamp(bulge * 0.85, 0.0, 1.0));
  gl_FragColor = vec4(col * intensity * 1.25, clamp(intensity * vAlpha, 0.0, 1.0));
}
`;

