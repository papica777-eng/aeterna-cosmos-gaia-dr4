export const TON618_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Cinema-Grade Relativistic Kerr Black Hole + Einstein Lensing Ring + Doppler Accretion Disk + Polar Jets
export const TON618_FRAGMENT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uOpacity;
uniform float uTilt;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    v += amp * noise(p);
    p = p * 2.06 + vec2(13.1, 7.7);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = (vUv - 0.5) * 2.25;
  float r = length(p);
  if (r > 1.12 || uOpacity <= 0.005) discard;

  float shadowR = 0.215;

  // 1. Photon ring & secondary Einstein gravitational lensing halo
  float photonRing = exp(-pow((r - shadowR * 1.06) * 44.0, 2.0)) * 2.1;
  float einsteinHalo = exp(-pow((r - shadowR * 1.48) * 11.0, 2.0)) * 0.42;

  // 2. Relativistic Doppler-beamed main accretion disk (tilted ellipse)
  vec2 dUv = vec2(p.x, p.y / max(0.14, uTilt));
  float rd = length(dUv);
  float ang = atan(dUv.y, dUv.x);
  float spiral = fbm(vec2(rd * 7.5 - uTime * 0.35, ang * 2.5 + rd * 5.2 - uTime * 0.72));
  float bands = 0.55 + 0.45 * sin(rd * 34.0 - uTime * 1.6 + spiral * 4.5);

  float diskMask = smoothstep(shadowR * 1.02, shadowR * 1.28, rd) * smoothstep(1.04, 0.38, rd);
  // Thin vertical thickness profile
  float diskThick = exp(-abs(p.y) * (8.0 + rd * 7.0));
  float diskIntensity = diskMask * (0.45 + 0.75 * spiral) * bands * (0.55 + 0.85 * diskThick);

  // 3. Gravitationally-lensed upper & lower back-of-disk arcs (Gargantua warp)
  float lensedArc = exp(-pow((r - shadowR * 1.16) * 14.5, 2.0))
                  * smoothstep(0.02, 0.32, abs(p.y))
                  * (0.65 + 0.55 * fbm(vec2(ang * 4.0 - uTime * 0.6, r * 14.0)));

  // 4. Relativistic Doppler beaming (left side approaching = hotter blue-white, right = amber-crimson)
  float doppler = clamp(0.5 - p.x * 0.72, 0.0, 1.0);
  vec3 hotPlasma = vec3(1.00, 0.96, 0.88);
  vec3 goldPlasma = vec3(1.00, 0.72, 0.34);
  vec3 deepAmber = vec3(0.88, 0.32, 0.10);
  vec3 blueShift = vec3(0.76, 0.89, 1.00);

  vec3 diskCol = mix(deepAmber, goldPlasma, smoothstep(0.15, 0.7, doppler));
  diskCol = mix(diskCol, mix(hotPlasma, blueShift, 0.35), smoothstep(0.55, 1.0, doppler) * smoothstep(0.75, 0.25, rd));
  float beamingGain = 0.58 + 1.05 * doppler;

  // 5. Twin collimated relativistic polar jets (vertical axis)
  float jetWidth = 0.032 + abs(p.y) * 0.095;
  float jetCore = exp(-pow(p.x / jetWidth, 2.0)) * smoothstep(shadowR * 0.92, shadowR * 1.6, abs(p.y)) * smoothstep(1.08, 0.32, abs(p.y));
  float jetTurb = 0.6 + 0.4 * fbm(vec2(p.x * 16.0, abs(p.y) * 8.0 - uTime * 1.8));
  vec3 jetCol = mix(vec3(0.96, 0.78, 0.62), vec3(0.68, 0.84, 1.0), smoothstep(0.3, 0.95, abs(p.y))) * jetCore * jetTurb * 1.15;

  // Combine all physical components with cinema HDR contrast
  vec3 col = diskCol * diskIntensity * beamingGain * 1.15;
  col += mix(goldPlasma, hotPlasma, 0.45) * lensedArc * (0.65 + 0.4 * doppler) * 1.05;
  col += vec3(1.0, 0.92, 0.74) * photonRing * 0.72;
  col += vec3(0.55, 0.74, 1.0) * einsteinHalo * 0.65;
  col += jetCol * 0.78;

  // Carve pitch-black event horizon shadow (front disk still passes across bottom-front)
  float frontDiskOcclusion = smoothstep(0.0, -0.07, p.y) * diskMask * 0.72;
  float horizonMask = smoothstep(shadowR * 0.96, shadowR * 1.04, r);
  col *= max(horizonMask, frontDiskOcclusion);

  // Outer radial vignette for seamless blend into deep cosmos
  float edgeFade = smoothstep(1.10, 0.62, r);
  float alpha = clamp((length(col) * 1.15 + (1.0 - horizonMask) * 0.96) * edgeFade * uOpacity, 0.0, 1.0);

  gl_FragColor = vec4(col * edgeFade, alpha);
}
`;
