// AETERNA COSMOS v3.0 — 100% Real-Data-Only Stellar System Materializer
// Renders real ESA Gaia DR4 stellar photosphere (from bpRp & absMg), real binary companion ONLY if star.isBinary,
// and ONLY NASA Exoplanet Archive confirmed worlds when star.confirmedSystemId matches realExoplanets.ts.
// ZERO fictional/invented planets on random Gaia stars, Sirius A/B, or Pleiades!

import * as THREE from 'three';
import {
  EXOPLANET_FRAGMENT,
  EXOPLANET_VERTEX,
  STAR_CORONA_FRAGMENT,
  STAR_CORONA_VERTEX,
  STAR_SURFACE_FRAGMENT,
  STAR_SURFACE_VERTEX,
} from './shaders/proceduralStarSystem.glsl';
import {
  EXOPLANET_HONEST_CAPTION_BG,
  EXOPLANET_HONEST_CAPTION_EN,
  REAL_EXOPLANET_SYSTEMS,
  findConfirmedSystemByStarName,
  type ConfirmedExoplanet,
} from '../data/realExoplanets';

export interface MaterializedPlanetInfo {
  index: number;
  name: string;
  archetypeName: string;
  archetypeNameBg: string;
  radius: number;
  radiusEarth: number;
  massEarth: number;
  periodDays: number;
  semiMajorAu: number;
  eqTempK: number;
  discoveryYear: number;
  captionEn: string;
  captionBg: string;
  mesh: THREE.Mesh;
  pivot: THREE.Object3D;
  speed: number;
  spinSpeed: number;
  mat: THREE.ShaderMaterial;
}

export interface StarSystemInput {
  name: string;
  x: number;
  y: number;
  z: number;
  bpRp: number;
  absMg: number;
  distPc: number;
  isBinary?: boolean;
  confirmedSystemId?: string;
}

export function planckColorJs(bpRp: number): THREE.Color {
  const t = Math.max(0, Math.min(1, (bpRp + 0.45) / 4.25));
  const c = new THREE.Color();
  if (t < 0.14) c.setRGB(0.62, 0.78, 1.0);
  else if (t < 0.28) c.setRGB(0.88, 0.94, 1.0);
  else if (t < 0.42) c.setRGB(1.0, 0.97, 0.9);
  else if (t < 0.64) c.setRGB(1.0, 0.86, 0.58);
  else if (t < 0.82) c.setRGB(1.0, 0.62, 0.32);
  else c.setRGB(1.0, 0.36, 0.2);
  return c;
}

export class ProceduralStarSystem {
  public group = new THREE.Group();
  public starRadius = 0.0045;
  public planets: MaterializedPlanetInfo[] = [];
  public confirmedSystemSourceEn: string | null = null;
  public confirmedSystemSourceBg: string | null = null;

  private starMat: THREE.ShaderMaterial | null = null;
  private coronaMat: THREE.ShaderMaterial | null = null;
  private coronaMesh: THREE.Mesh | null = null;
  private companionPivot: THREE.Object3D | null = null;
  private companionCorona: THREE.Mesh | null = null;

  constructor(_ringTex?: THREE.Texture | null) {
    this.group.visible = false;
  }

  public materialize(star: StarSystemInput): void {
    this.clear();
    this.group.position.set(star.x, star.y, star.z);
    this.group.visible = true;

    const seed = Math.abs(star.x * 13.7 + star.y * 29.3 + star.z * 47.1 + star.bpRp * 7.3) + 1.0;
    const starColor = planckColorJs(star.bpRp);

    // Visual local stage scale smoothly scaled by real Gaia absolute magnitude M_G
    const lumScale = Math.max(0.65, Math.min(1.65, (8.0 - star.absMg) / 8.0 + 0.6));
    this.starRadius = 0.0042 * lumScale;

    // 1. Real ESA Gaia DR4 Star 3D Photosphere (color from real bpRp, size from real absMg)
    this.starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_SURFACE_VERTEX,
      fragmentShader: STAR_SURFACE_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: starColor },
        uSeed: { value: seed % 100 },
      },
    });
    const starMesh = new THREE.Mesh(new THREE.SphereGeometry(this.starRadius, 96, 96), this.starMat);
    this.group.add(starMesh);

    // 2. Camera-facing Optical Corona
    this.coronaMat = new THREE.ShaderMaterial({
      vertexShader: STAR_CORONA_VERTEX,
      fragmentShader: STAR_CORONA_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: starColor },
        uIntensity: { value: 1.12 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.coronaMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(this.starRadius * 6.2, this.starRadius * 6.2),
      this.coronaMat
    );
    this.group.add(this.coronaMesh);

    // 3. Real Binary Companion ONLY if star.isBinary === true (e.g. Sirius A+B, real M52 v5.1 Gaia DR4 binaries)
    if (star.isBinary) {
      this.companionPivot = new THREE.Object3D();
      this.companionPivot.rotation.y = 0.85;
      // Sirius B is a hot blue-white DA2 white dwarf; generic Gaia wide binaries use cooler/hotter complement
      const isSirius = star.name.toLowerCase().includes('sirius');
      const compColor = isSirius ? new THREE.Color(0.76, 0.88, 1.0) : planckColorJs(star.bpRp > 0.8 ? 0.15 : 1.85);
      const compRadius = isSirius ? this.starRadius * 0.24 : this.starRadius * 0.44;

      const compMat = new THREE.ShaderMaterial({
        vertexShader: STAR_SURFACE_VERTEX,
        fragmentShader: STAR_SURFACE_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uBaseColor: { value: compColor },
          uSeed: { value: (seed + 41) % 100 },
        },
      });
      const compMesh = new THREE.Mesh(new THREE.SphereGeometry(compRadius, 64, 64), compMat);
      compMesh.position.set(this.starRadius * 3.8, this.starRadius * 0.32, 0);
      this.companionPivot.add(compMesh);

      this.companionCorona = new THREE.Mesh(
        new THREE.PlaneGeometry(compRadius * 5.8, compRadius * 5.8),
        new THREE.ShaderMaterial({
          vertexShader: STAR_CORONA_VERTEX,
          fragmentShader: STAR_CORONA_FRAGMENT,
          uniforms: {
            uTime: { value: 0 },
            uColor: { value: compColor },
            uIntensity: { value: 0.95 },
          },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      this.companionCorona.position.copy(compMesh.position);
      this.companionPivot.add(this.companionCorona);
      this.group.add(this.companionPivot);
    }

    // 4. REAL CONFIRMED NASA EXOPLANETS ONLY — ZERO FICTIONAL WORLDS!
    const confirmedSystem =
      (star.confirmedSystemId ? REAL_EXOPLANET_SYSTEMS[star.confirmedSystemId] : null) ??
      findConfirmedSystemByStarName(star.name);

    if (!confirmedSystem) {
      // Strictly ZERO fake planets for Sirius A/B, Pleiades, and all non-exoplanet Gaia DR4 stars!
      this.planets = [];
      return;
    }

    this.confirmedSystemSourceEn = confirmedSystem.sourceNoteEn;
    this.confirmedSystemSourceBg = confirmedSystem.sourceNoteBg;

    const confirmedList: ConfirmedExoplanet[] = confirmedSystem.planets;
    const minAu = Math.min(...confirmedList.map((p) => p.semiMajorAu));
    const maxAu = Math.max(...confirmedList.map((p) => p.semiMajorAu));
    const logSpan = Math.max(0.01, Math.log10(maxAu / Math.max(1e-5, minAu)));

    for (let i = 0; i < confirmedList.length; i++) {
      const exo = confirmedList[i];

      // Logarithmic orbital spacing preserves true NASA ordering while keeping all worlds inspectable in 3D
      const logNorm =
        confirmedList.length > 1
          ? Math.log10(exo.semiMajorAu / Math.max(1e-5, minAu)) / logSpan
          : 0.0;
      const orbitR = this.starRadius * (2.65 + logNorm * (2.2 + confirmedList.length * 1.15) + i * 0.45);

      // Visual sphere radius monotonically scaled to real NASA R_Earth
      const rScale = Math.min(0.46, Math.max(0.14, 0.16 + Math.log2(Math.max(0.5, exo.radiusEarth) + 0.4) * 0.085));
      const pRadius = this.starRadius * rScale;

      // Subtle real orbital path guide for confirmed NASA worlds
      const orbitPts: THREE.Vector3[] = [];
      for (let k = 0; k <= 96; k++) {
        const a = (k / 96) * Math.PI * 2;
        orbitPts.push(new THREE.Vector3(Math.cos(a) * orbitR, 0, Math.sin(a) * orbitR));
      }
      const orbitLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(orbitPts),
        new THREE.LineBasicMaterial({
          color: exo.eqTempK >= 220 && exo.eqTempK <= 310 ? 0x38bdf8 : 0xe8c170,
          transparent: true,
          opacity: 0.24,
        })
      );
      this.group.add(orbitLine);

      const pivot = new THREE.Object3D();
      pivot.rotation.y = i * 1.38 + 0.45;
      this.group.add(pivot);

      const pMat = new THREE.ShaderMaterial({
        vertexShader: EXOPLANET_VERTEX,
        fragmentShader: EXOPLANET_FRAGMENT,
        uniforms: {
          uStarPos: { value: new THREE.Vector3(star.x, star.y, star.z) },
          uStarColor: { value: starColor },
          uTime: { value: 0 },
          uSeed: { value: seed + i * 19.7 },
          uTeqK: { value: exo.eqTempK },
          uIsGasGiant: { value: exo.isGasGiant ? 1.0 : 0.0 },
        },
      });
      const pMesh = new THREE.Mesh(new THREE.SphereGeometry(pRadius, 64, 64), pMat);
      pMesh.position.set(orbitR, 0, 0);
      pivot.add(pMesh);

      // Orbital angular rate inversely scaled to real NASA orbital period
      const speed = Math.min(0.48, Math.max(0.015, 0.85 / Math.pow(Math.max(0.5, exo.periodDays), 0.55)));

      this.planets.push({
        index: i,
        name: exo.name,
        archetypeName: exo.classificationEn,
        archetypeNameBg: exo.classificationBg,
        radius: pRadius,
        radiusEarth: exo.radiusEarth,
        massEarth: exo.massEarth,
        periodDays: exo.periodDays,
        semiMajorAu: exo.semiMajorAu,
        eqTempK: exo.eqTempK,
        discoveryYear: exo.discoveryYear,
        captionEn: EXOPLANET_HONEST_CAPTION_EN,
        captionBg: EXOPLANET_HONEST_CAPTION_BG,
        mesh: pMesh,
        pivot,
        speed,
        spinSpeed: 0.24,
        mat: pMat,
      });
    }
  }

  public update(dt: number, elapsed: number, cameraQuat: THREE.Quaternion): void {
    if (!this.group.visible) return;
    if (this.starMat) this.starMat.uniforms.uTime.value = elapsed;
    if (this.coronaMat) this.coronaMat.uniforms.uTime.value = elapsed;
    if (this.coronaMesh) this.coronaMesh.quaternion.copy(cameraQuat);
    if (this.companionPivot) this.companionPivot.rotation.y += dt * 0.04;
    if (this.companionCorona) this.companionCorona.quaternion.copy(cameraQuat);

    for (const p of this.planets) {
      p.pivot.rotation.y += p.speed * dt * 0.14;
      p.mesh.rotation.y += p.spinSpeed * dt * 0.35;
      p.mat.uniforms.uTime.value = elapsed;
    }
  }

  public clear(): void {
    while (this.group.children.length > 0) {
      const child = this.group.children[0];
      this.group.remove(child);
    }
    this.planets = [];
    this.confirmedSystemSourceEn = null;
    this.confirmedSystemSourceBg = null;
    this.starMat = null;
    this.coronaMat = null;
    this.coronaMesh = null;
    this.companionPivot = null;
    this.companionCorona = null;
    this.group.visible = false;
  }
}
