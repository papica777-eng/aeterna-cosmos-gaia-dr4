export const EARTH_VERTEX = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const EARTH_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D uDayMap;
uniform sampler2D uNightMap;
uniform sampler2D uCloudsMap;
uniform vec3 uSunDir;
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vPosWorld);

  float ndotl = dot(N, L);
  float dayMix = smoothstep(-0.18, 0.24, ndotl);
  float twilight = exp(-pow((ndotl + 0.02) * 7.0, 2.0));

  vec3 dayCol = texture2D(uDayMap, vUv).rgb;
  vec3 nightCol = texture2D(uNightMap, vUv).rgb;

  vec2 cloudUv = vec2(fract(vUv.x + uTime * 0.0022), vUv.y);
  float clouds = texture2D(uCloudsMap, cloudUv).r;

  // Specular ocean glint on day side
  vec3 H = normalize(L + V);
  float oceanMask = smoothstep(0.08, 0.35, dayCol.b - dayCol.r * 0.75);
  float spec = pow(max(dot(N, H), 0.0), 42.0) * oceanMask * dayMix * (1.0 - clouds * 0.75) * 0.45;

  // Compose day surface + clouds
  vec3 litDay = dayCol * (0.14 + max(ndotl, 0.0) * 1.18) + vec3(spec);
  litDay = mix(litDay, vec3(0.95, 0.97, 1.0) * (0.2 + max(ndotl, 0.0) * 1.08), clouds * 0.78);

  // Compose glowing golden city lights on night hemisphere
  vec3 litNight = nightCol * vec3(1.25, 0.92, 0.52) * (1.0 - clouds * 0.55) * 1.35;

  vec3 color = mix(litNight, litDay, dayMix);

  // Sunset terminator scattering + Rayleigh atmospheric rim
  color += vec3(0.95, 0.38, 0.14) * twilight * 0.22;
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
  color += vec3(0.24, 0.58, 1.0) * fresnel * (0.25 + 0.75 * dayMix) * 0.85;

  gl_FragColor = vec4(color, 1.0);
}
`;

export const ATMOSPHERE_VERTEX = /* glsl */ `
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const ATMOSPHERE_FRAGMENT = /* glsl */ `
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uGlowColor;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  float sunSide = smoothstep(-0.45, 0.65, dot(N, normalize(uSunDir)));
  float alpha = rim * (0.28 + 0.72 * sunSide) * 0.78;
  gl_FragColor = vec4(uGlowColor * 1.35, alpha);
}
`;

export const SUN_VERTEX = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const SUN_FRAGMENT = /* glsl */ `
precision highp float;
uniform sampler2D uSunMap;
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

void main() {
  vec2 uv1 = vec2(fract(vUv.x + uTime * 0.008), vUv.y);
  vec2 uv2 = vec2(fract(vUv.x - uTime * 0.005), fract(vUv.y + 0.03 * sin(uTime * 0.4 + vUv.x * 12.0)));
  vec3 tex = texture2D(uSunMap, uv1).rgb * 0.72 + texture2D(uSunMap, uv2).rgb * 0.42;

  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(cameraPosition - vPosWorld);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

  vec3 core = tex * vec3(1.38, 1.04, 0.62);
  vec3 limb = vec3(1.0, 0.42, 0.08) * fresnel * 1.1;
  gl_FragColor = vec4(core + limb, 1.0);
}
`;

