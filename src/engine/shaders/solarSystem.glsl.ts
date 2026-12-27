// AETERNA COSMOS v3.0 — True 8K Ultra-HD Solar System Shaders
// Deterministic Sobel tangent-space normal perturbation (dFdx/dFdy), cloud-cast shadows,
// rocky planet terminator relief (Moon/Mars/Mercury), and analytic Saturn ring umbra shadow.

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
uniform sampler2D uNormalMap;
uniform vec3 uSunDir;
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

// Screen-space derivative cotangent frame (Schueler) for seam-free tangent-space normal mapping
mat3 cotangentFrame(vec3 N, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p);
  vec3 dp2 = dFdy(p);
  vec2 duv1 = dFdx(uv);
  vec2 duv2 = dFdy(uv);

  vec3 dp2perp = cross(dp2, N);
  vec3 dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;

  float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-8);
  return mat3(T * invmax, B * invmax, N);
}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vPosWorld);

  vec3 dayCol = texture2D(uDayMap, vUv).rgb;
  vec3 nightCol = texture2D(uNightMap, vUv).rgb;

  // Mask mirror-flat oceans vs continental terrain
  float oceanMask = smoothstep(0.06, 0.28, dayCol.b - dayCol.r * 0.86) * step(dayCol.r, 0.52);

  // Tangent-space 4K Sobel mountain relief applied ONLY on continents (oceans stay mirror-flat!)
  mat3 TBN = cotangentFrame(N, vPosWorld, vUv);
  vec3 mapN = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
  mapN.xy *= (1.0 - oceanMask) * 1.15;
  vec3 Nland = normalize(TBN * normalize(mapN));
  vec3 Nsurf = normalize(mix(Nland, N, oceanMask));

  float ndotlGeom = dot(N, L);
  float ndotlRelief = dot(Nsurf, L);
  float dayMix = smoothstep(-0.16, 0.22, ndotlGeom);
  float twilight = exp(-pow((ndotlGeom + 0.015) * 7.4, 2.0));

  // Moving 8K clouds + real sun-projected cloud shadows onto Earth surface
  vec2 cloudUv = vec2(fract(vUv.x + uTime * 0.0018), vUv.y);
  float clouds = texture2D(uCloudsMap, cloudUv).r;

  // Project L into local UV tangent space for realistic cloud-cast shadow offset
  vec3 Tdir = normalize(TBN[0]);
  vec3 Bdir = normalize(TBN[1]);
  vec2 sunUvOffset = vec2(dot(L, Tdir), dot(L, Bdir)) * 0.00135;
  vec2 shadowUv = vec2(fract(cloudUv.x - sunUvOffset.x), clamp(cloudUv.y - sunUvOffset.y, 0.002, 0.998));
  float cloudShadowSample = texture2D(uCloudsMap, shadowUv).r;
  float cloudShadow = 1.0 - cloudShadowSample * smoothstep(0.02, 0.45, ndotlGeom) * 0.42;

  // Crisp ocean specular glint (strictly unperturbed flat N on water!)
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 64.0) * oceanMask * dayMix * (1.0 - clouds * 0.82) * 0.56;

  // Compose sunlit terrain + real Sobel relief + cloud shadows + bright sunlit cloud layer
  float diffuse = max(ndotlRelief, 0.0);
  vec3 litGround = dayCol * (0.08 + diffuse * 1.24) * cloudShadow + vec3(spec);

  // Clouds lit softly by geometric normal + warm sunset tint near terminator
  float cloudDiff = max(ndotlGeom, 0.0);
  vec3 cloudColor = mix(vec3(0.96, 0.98, 1.0), vec3(1.0, 0.64, 0.38), twilight * 0.55);
  vec3 litClouds = cloudColor * (0.12 + cloudDiff * 1.12);
  vec3 litDay = mix(litGround, litClouds, smoothstep(0.10, 0.92, clouds) * 0.84);

  // Glowing golden NASA Black Marble city lights on night hemisphere (occluded by thick clouds)
  vec3 litNight = nightCol * vec3(1.28, 0.92, 0.50) * (1.0 - clouds * 0.62) * 1.42;

  vec3 color = mix(litNight, litDay, dayMix);

  // Golden-amber Rayleigh-Mie twilight band + cobalt atmospheric limb
  color += vec3(0.96, 0.40, 0.14) * twilight * 0.24;
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.8);
  color += vec3(0.24, 0.60, 1.0) * fresnel * (0.22 + 0.78 * dayMix) * 0.88;

  gl_FragColor = vec4(color, 1.0);
}
`;

// High-Contrast 8K Rocky World Shader (Moon 8K, Mars 8K, Mercury 8K) with 4K Sobel Normal Relief
export const ROCKY_PLANET_VERTEX = /* glsl */ `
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

export const ROCKY_PLANET_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform vec3 uSunDir;
uniform vec3 uAtmoColor;
uniform float uAtmoStrength;
uniform float uNormalScale;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vPosWorld;

mat3 cotangentFrame(vec3 N, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p);
  vec3 dp2 = dFdy(p);
  vec2 duv1 = dFdx(uv);
  vec2 duv2 = dFdy(uv);

  vec3 dp2perp = cross(dp2, N);
  vec3 dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;

  float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-8);
  return mat3(T * invmax, B * invmax, N);
}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vPosWorld);

  vec3 albedo = texture2D(uAlbedoMap, vUv).rgb;
  mat3 TBN = cotangentFrame(N, vPosWorld, vUv);
  vec3 mapN = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
  mapN.xy *= uNormalScale;
  vec3 Nsurf = normalize(TBN * normalize(mapN));

  // Self-shadow horizon mask prevents relief normals from lighting the night hemisphere
  float horizon = smoothstep(-0.08, 0.14, dot(N, L));
  float diff = max(dot(Nsurf, L), 0.0) * horizon;

  // Subtle dusty Oren-Nayar rim lift on lit side (regolith back-scattering)
  float ndotv = max(dot(N, V), 0.0);
  float regolith = pow(1.0 - ndotv, 1.8) * max(dot(N, L), 0.0) * 0.12;

  vec3 col = albedo * (0.035 + diff * 1.32 + regolith);

  // Optional thin atmospheric haze (e.g. Mars salmon dust limb)
  if (uAtmoStrength > 0.001) {
    float rim = pow(1.0 - ndotv, 3.6);
    float dayRim = smoothstep(-0.25, 0.55, dot(N, L));
    col += uAtmoColor * rim * dayRim * uAtmoStrength;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

// Analytic Ray-Sphere Planetary Shadow Shader for 8K (8192x500) Saturn Cassini Rings
export const SATURN_RING_VERTEX = /* glsl */ `
varying vec2 vUv;
varying vec3 vPosWorld;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const SATURN_RING_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D uRingMap;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform vec3 uSunDir;

varying vec2 vUv;
varying vec3 vPosWorld;

void main() {
  vec4 tex = texture2D(uRingMap, vUv);
  if (tex.a < 0.015) discard;

  // Analytic ray-sphere intersection from ring fragment toward the Sun
  vec3 L = normalize(uSunDir);
  vec3 oc = vPosWorld - uPlanetCenter;
  float proj = dot(oc, L);
  float shadow = 1.0;

  // Only fragments on the anti-solar side of Saturn can fall in Saturn's umbra
  if (proj < 0.0) {
    vec3 closest = oc - L * proj;
    float d = length(closest);
    // Crisp Cassini umbra with realistic penumbra transition
    shadow = smoothstep(uPlanetRadius * 0.96, uPlanetRadius * 1.03, d);
  }

  // Subtle ice-particle phase illumination
  vec3 V = normalize(cameraPosition - vPosWorld);
  float phase = 0.88 + 0.16 * max(dot(V, L), 0.0);
  vec3 lit = tex.rgb * vec3(1.06, 0.99, 0.90) * phase * (0.055 + 0.945 * shadow);

  gl_FragColor = vec4(lit, tex.a * 0.95);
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
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.3);
  float sunSide = smoothstep(-0.42, 0.65, dot(N, normalize(uSunDir)));
  float alpha = rim * (0.24 + 0.76 * sunSide) * 0.78;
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
