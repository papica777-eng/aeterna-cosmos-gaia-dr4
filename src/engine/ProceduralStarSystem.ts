import * as THREE from 'three';
import {
  EXOPLANET_FRAGMENT,
  EXOPLANET_VERTEX,
  STAR_CORONA_FRAGMENT,
  STAR_CORONA_VERTEX,
  STAR_SURFACE_FRAGMENT,
  STAR_SURFACE_VERTEX,
} from './shaders/proceduralStarSystem.glsl';

export interface MaterializedPlanetInfo {
  index: number;
  name: string;
  archetypeName: string;
  radius: number;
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
  planetCount?: number;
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

function seededRand(seed: number): () => number {
  let s = Math.floor(Math.abs(seed * 2654435761)) >>> 0 || 1337;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class ProceduralStarSystem {
  public group = new THREE.Group();
  public starRadius = 0.0045;
  public planets: MaterializedPlanetInfo[] = [];

  private starMat: THREE.ShaderMaterial | null = null;
  private coronaMat: THREE.ShaderMaterial | null = null;
  private coronaMesh: THREE.Mesh | null = null;
  private companionPivot: THREE.Object3D | null = null;
  private companionCorona: THREE.Mesh | null = null;
  private ringTex: THREE.Texture | null = null;

  constructor(ringTex: THREE.Texture | null) {
    this.ringTex = ringTex;
    this.group.visible = false;
  }

  public materialize(star: StarSystemInput): void {
    this.clear();
    this.group.position.set(star.x, star.y, star.z);
    this.group.visible = true;

    const seed = Math.abs(star.x * 13.7 + star.y * 29.3 + star.z * 47.1 + star.bpRp * 7.3) + 1.0;
    const rand = seededRand(seed);
    const starColor = planckColorJs(star.bpRp);

    // Visual local stage scale (smoothly scaled by absolute magnitude)
    const lumScale = Math.max(0.65, Math.min(1.65, (8.0 - star.absMg) / 8.0 + 0.6));
    this.starRadius = 0.0042 * lumScale;

    // 1. Primary 3D Volumetric Boiling Star Photosphere
    this.starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_SURFACE_VERTEX,
      fragmentShader: STAR_SURFACE_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: starColor },
        uSeed: { value: seed % 100 },
      },
    });
    const starMesh = new THREE.Mesh(new THREE.SphereGeometry(this.starRadius, 64, 64), this.starMat);
    this.group.add(starMesh);

    // 2. Camera-facing Optical Corona + Anamorphic Flare Billboard
    this.coronaMat = new THREE.ShaderMaterial({
      vertexShader: STAR_CORONA_VERTEX,
      fragmentShader: STAR_CORONA_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: starColor },
        uIntensity: { value: 1.15 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.coronaMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(this.starRadius * 6.4, this.starRadius * 6.4),
      this.coronaMat
    );
    this.group.add(this.coronaMesh);

    // 3. Optional Binary Companion Star
    if (star.isBinary) {
      this.companionPivot = new THREE.Object3D();
      this.companionPivot.rotation.y = rand() * Math.PI * 2;
      const compColor = planckColorJs(star.bpRp > 0.8 ? 0.1 : 1.9);
      const compRadius = this.starRadius * 0.42;
      const compMat = new THREE.ShaderMaterial({
        vertexShader: STAR_SURFACE_VERTEX,
        fragmentShader: STAR_SURFACE_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uBaseColor: { value: compColor },
          uSeed: { value: (seed + 41) % 100 },
        },
      });
      const compMesh = new THREE.Mesh(new THREE.SphereGeometry(compRadius, 40, 40), compMat);
      compMesh.position.set(this.starRadius * 4.2, this.starRadius * 0.35, 0);
      this.companionPivot.add(compMesh);

      this.companionCorona = new THREE.Mesh(
        new THREE.PlaneGeometry(compRadius * 5.6, compRadius * 5.6),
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

    // 4. Deterministic Procedural 3D Exoplanets (3..5 worlds)
    const letters = ['b', 'c', 'd', 'e', 'f', 'g'];
    const archetypes = [
      { id: 0, label: 'Lava World', rMul: 0.19 },
      { id: 1, label: 'Habitable Ocean', rMul: 0.24 },
      { id: 2, label: 'Ringed Gas Giant', rMul: 0.42 },
      { id: 3, label: 'Cryo-Ice World', rMul: 0.26 },
    ];
    const pCount = star.planetCount ?? (3 + Math.floor(rand() * 2));
    for (let i = 0; i < pCount; i++) {
      const arch = archetypes[i % archetypes.length];
      const orbitR = this.starRadius * (2.9 + i * 2.15 + rand() * 0.5);
      const pRadius = this.starRadius * arch.rMul * (0.85 + rand() * 0.3);

      const pivot = new THREE.Object3D();
      pivot.rotation.y = i * 1.65 + rand() * 1.4;
      this.group.add(pivot);

      const pMat = new THREE.ShaderMaterial({
        vertexShader: EXOPLANET_VERTEX,
        fragmentShader: EXOPLANET_FRAGMENT,
        uniforms: {
          uStarPos: { value: new THREE.Vector3(star.x, star.y, star.z) },
          uStarColor: { value: starColor },
          uTime: { value: 0 },
          uSeed: { value: seed + i * 19.7 },
          uArchetype: { value: arch.id },
        },
      });
      const pMesh = new THREE.Mesh(new THREE.SphereGeometry(pRadius, 48, 48), pMat);
      pMesh.position.set(orbitR, (rand() - 0.5) * this.starRadius * 0.25, 0);
      pivot.add(pMesh);

      if (arch.id === 2 && this.ringTex) {
        const ringGeo = new THREE.RingGeometry(pRadius * 1.35, pRadius * 2.35, 64);
        const pos = ringGeo.attributes.position;
        const uvs = ringGeo.attributes.uv;
        for (let k = 0; k < pos.count; k++) {
          const r = Math.hypot(pos.getX(k), pos.getY(k));
          uvs.setXY(k, (r - pRadius * 1.35) / (pRadius * 1.0), 0.5);
        }
        const ring = new THREE.Mesh(
          ringGeo,
          new THREE.MeshBasicMaterial({
            map: this.ringTex,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.78,
            depthWrite: false,
          })
        );
        ring.rotation.x = Math.PI * 0.5 - 0.35;
        pMesh.add(ring);
      }

      this.planets.push({
        index: i,
        name: `${star.name.split(' ')[0]} ${letters[i] ?? i + 1}`,
        archetypeName: arch.label,
        radius: pRadius,
        mesh: pMesh,
        pivot,
        speed: 0.18 / (1 + i * 0.55),
        spinSpeed: 0.25 + rand() * 0.3,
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
    this.starMat = null;
    this.coronaMat = null;
    this.coronaMesh = null;
    this.companionPivot = null;
    this.companionCorona = null;
    this.group.visible = false;
  }
}

