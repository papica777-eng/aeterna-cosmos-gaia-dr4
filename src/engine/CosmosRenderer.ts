import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import gsap from 'gsap';

import {
  loadGaiaChunk,
  loadManifest,
  loadSearchableStars,
  loadSparcGalaxies,
  loadWideBinaries,
  type CatalogManifest,
  type GaiaStarChunk,
  type SearchableStar,
  type SparcGalaxy,
} from './gaiaLoader';
import { wasmBridge } from './wasmBridge';
import { GAIA_STARS_FRAGMENT, GAIA_STARS_VERTEX } from './shaders/gaiaStars.glsl';
import {
  ATMOSPHERE_FRAGMENT,
  ATMOSPHERE_VERTEX,
  EARTH_FRAGMENT,
  EARTH_VERTEX,
  SUN_FRAGMENT,
  SUN_VERTEX,
} from './shaders/solarSystem.glsl';
import { TON618_FRAGMENT, TON618_VERTEX } from './shaders/ton618Quasar.glsl';
import { SPARC_GALAXY_FRAGMENT, SPARC_GALAXY_VERTEX } from './shaders/milkyWayNebula.glsl';
import { COSMIC_WAYPOINTS, type CosmicWaypoint, type ScaleMode } from '../data/waypoints';

export type QualityTier = 'ultra' | 'high' | 'lite';

export interface RendererCallbacks {
  onManifest?: (m: CatalogManifest) => void;
  onSearchableReady?: (stars: SearchableStar[], galaxies: SparcGalaxy[]) => void;
  onProgress?: (loadedStars: number, totalStars: number, tier: number) => void;
  onTelemetry?: (fps: number, camDist: number, scaleMode: ScaleMode) => void;
  onWaypointChange?: (wp: CosmicWaypoint) => void;
  onTier0Ready?: () => void;
}

interface PlanetEntry {
  mesh: THREE.Mesh;
  pivot: THREE.Object3D;
  orbitRadius: number;
  speed: number;
  spinSpeed: number;
}

export class CosmosRenderer {
  private container: HTMLElement;
  private baseUrl: string;
  private callbacks: RendererCallbacks;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private composer!: EffectComposer;
  private bloomPass!: UnrealBloomPass;

  private clock = new THREE.Clock();
  private rafId = 0;
  private disposed = false;

  // Scene scale groups
  private skyboxMesh!: THREE.Mesh;
  private solarGroup = new THREE.Group();
  private gaiaGroup = new THREE.Group();
  private sparcGroup = new THREE.Group();
  private ton618Group = new THREE.Group();

  // Dynamic objects & uniforms
  private gaiaTierMeshes: THREE.Points[] = [];
  private gaiaMaterials: THREE.ShaderMaterial[] = [];
  private wideBinaryLines: THREE.LineSegments | null = null;
  private shellRingsGroup = new THREE.Group();
  private galacticGridHelper: THREE.Object3D | null = null;
  private solarOrbitsGroup = new THREE.Group();
  private planets: PlanetEntry[] = [];
  private earthMat: THREE.ShaderMaterial | null = null;
  private sunMat: THREE.ShaderMaterial | null = null;
  private sparcMat: THREE.ShaderMaterial | null = null;
  private ton618Mat: THREE.ShaderMaterial | null = null;
  private ton618Mesh: THREE.Mesh | null = null;

  // State
  private currentScaleMode: ScaleMode = 'solar';
  private quality: QualityTier = 'ultra';
  private timeYears = 0;
  private spectralFilter = -1;
  private showWideBinaries = true;
  private showShells = true;
  private showGrid = false;
  private showOrbits = true;
  private autoVoyageTimer: number | null = null;
  private autoVoyageIndex = 0;
  private fpsFrames = 0;
  private fpsAccum = 0;
  private currentFps = 60;
  private loadedStarsTotal = 0;

  constructor(container: HTMLElement, baseUrl: string, callbacks: RendererCallbacks) {
    this.container = container;
    this.baseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    this.callbacks = callbacks;

    this.initRenderer();
    this.initSkybox();
    this.initSolarSystem();
    this.initGaiaGuides();
    this.initTon618();

    this.scene.add(this.solarGroup);
    this.scene.add(this.gaiaGroup);
    this.scene.add(this.sparcGroup);
    this.scene.add(this.ton618Group);

    this.setScaleVisibility('solar');
    window.addEventListener('resize', this.handleResize);
    this.animate();
    void this.bootDataPipeline();
  }

  private initRenderer(): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      logarithmicDepthBuffer: true,
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02040a);

    this.camera = new THREE.PerspectiveCamera(52, w / h, 0.0004, 15000);
    const wp0 = COSMIC_WAYPOINTS[0];
    this.camera.position.set(...wp0.camPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.rotateSpeed = 0.65;
    this.controls.zoomSpeed = 1.05;
    this.controls.minDistance = 0.012;
    this.controls.maxDistance = 1400;
    this.controls.target.set(...wp0.target);
    this.controls.update();

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.28, 0.35, 0.78);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
  }

  private initSkybox(): void {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(`${this.baseUrl}textures/8k_stars_milky_way.jpg`);
    tex.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.SphereGeometry(6000, 48, 32);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      side: THREE.BackSide,
      color: new THREE.Color(0x6c7fa0),
      depthWrite: false,
      transparent: true,
      opacity: 0.42,
    });
    this.skyboxMesh = new THREE.Mesh(geo, mat);
    this.scene.add(this.skyboxMesh);
  }

  private initSolarSystem(): void {
    const loader = new THREE.TextureLoader();
    const loadTex = (name: string) => {
      const t = loader.load(`${this.baseUrl}textures/${name}`);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    };

    // Sun light + soft ambient
    const sunLight = new THREE.PointLight(0xfff5e4, 2.8, 0, 0);
    this.solarGroup.add(sunLight);
    this.solarGroup.add(new THREE.AmbientLight(0x203050, 0.45));

    // Sun with animated photosphere shader
    const sunTex = loadTex('4k_sun.webp');
    this.sunMat = new THREE.ShaderMaterial({
      vertexShader: SUN_VERTEX,
      fragmentShader: SUN_FRAGMENT,
      uniforms: {
        uSunMap: { value: sunTex },
        uTime: { value: 0 },
      },
    });
    const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(0.011, 48, 48), this.sunMat);
    this.solarGroup.add(sunMesh);

    // Volumetric solar corona sprite
    const coronaGeo = new THREE.SphereGeometry(0.0155, 32, 32);
    const coronaMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      uniforms: {
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uGlowColor: { value: new THREE.Color(1.0, 0.62, 0.22) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
    });
    this.solarGroup.add(new THREE.Mesh(coronaGeo, coronaMat));

    // Scaled visual Solar System (compact 0.02..0.16 pc visual radius so Earth/Saturn feel grand)
    const specs: Array<{
      name: string;
      radius: number;
      orbit: number;
      speed: number;
      spin: number;
      tex: string;
      isEarth?: boolean;
      hasRings?: boolean;
      angle0: number;
    }> = [
      { name: 'Mercury', radius: 0.0018, orbit: 0.021, speed: 0.28, spin: 0.08, tex: '4k_mercury.webp', angle0: 0.6 },
      { name: 'Venus', radius: 0.0031, orbit: 0.030, speed: 0.20, spin: -0.04, tex: '4k_venus.webp', angle0: 2.1 },
      { name: 'Earth', radius: 0.0036, orbit: 0.043, speed: 0.14, spin: 0.24, tex: '4k_earth_day.webp', isEarth: true, angle0: 0.88 },
      { name: 'Mars', radius: 0.0024, orbit: 0.056, speed: 0.10, spin: 0.22, tex: '4k_mars.webp', angle0: 3.7 },
      { name: 'Jupiter', radius: 0.0078, orbit: 0.078, speed: 0.055, spin: 0.45, tex: '4k_jupiter.webp', angle0: 5.1 },
      { name: 'Saturn', radius: 0.0064, orbit: 0.104, speed: 0.038, spin: 0.38, tex: '4k_saturn.webp', hasRings: true, angle0: 2.42 },
      { name: 'Uranus', radius: 0.0044, orbit: 0.128, speed: 0.024, spin: 0.28, tex: '2k_uranus.webp', angle0: 4.5 },
      { name: 'Neptune', radius: 0.0042, orbit: 0.150, speed: 0.018, spin: 0.26, tex: '2k_neptune.webp', angle0: 1.2 },
    ];

    for (const s of specs) {
      // Orbit ring
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 128; i++) {
        const a = (i / 128) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * s.orbit, 0, Math.sin(a) * s.orbit));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: s.isEarth ? 0x38bdf8 : 0xe8c170,
        transparent: true,
        opacity: s.isEarth ? 0.35 : 0.16,
      });
      this.solarOrbitsGroup.add(new THREE.Line(orbitGeo, orbitMat));

      const pivot = new THREE.Object3D();
      pivot.rotation.y = s.angle0;
      this.solarGroup.add(pivot);

      let mesh: THREE.Mesh;
      if (s.isEarth) {
        const dayMap = loadTex('4k_earth_day.webp');
        const nightMap = loadTex('4k_earth_night.webp');
        const cloudsMap = loadTex('4k_earth_clouds.webp');
        this.earthMat = new THREE.ShaderMaterial({
          vertexShader: EARTH_VERTEX,
          fragmentShader: EARTH_FRAGMENT,
          uniforms: {
            uDayMap: { value: dayMap },
            uNightMap: { value: nightMap },
            uCloudsMap: { value: cloudsMap },
            uSunDir: { value: new THREE.Vector3(-1, 0.15, -1).normalize() },
            uTime: { value: 0 },
          },
        });
        mesh = new THREE.Mesh(new THREE.SphereGeometry(s.radius, 64, 64), this.earthMat);
        mesh.position.set(s.orbit, 0, 0);

        // Rayleigh atmosphere shell
        const atmo = new THREE.Mesh(
          new THREE.SphereGeometry(s.radius * 1.045, 48, 48),
          new THREE.ShaderMaterial({
            vertexShader: ATMOSPHERE_VERTEX,
            fragmentShader: ATMOSPHERE_FRAGMENT,
            uniforms: {
              uSunDir: { value: new THREE.Vector3(-1, 0.15, -1).normalize() },
              uGlowColor: { value: new THREE.Color(0.28, 0.64, 1.0) },
            },
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.BackSide,
          })
        );
        mesh.add(atmo);

        // 4K Moon
        const moon = new THREE.Mesh(
          new THREE.SphereGeometry(s.radius * 0.27, 28, 28),
          new THREE.MeshStandardMaterial({ map: loadTex('4k_moon.webp'), roughness: 0.9 })
        );
        moon.position.set(s.radius * 2.4, s.radius * 0.25, 0);
        mesh.add(moon);
      } else {
        const mat = new THREE.MeshStandardMaterial({
          map: loadTex(s.tex),
          roughness: 0.78,
          metalness: 0.04,
        });
        mesh = new THREE.Mesh(new THREE.SphereGeometry(s.radius, 48, 48), mat);
        mesh.position.set(s.orbit, 0, 0);

        if (s.hasRings) {
          const ringGeo = new THREE.RingGeometry(s.radius * 1.32, s.radius * 2.45, 96);
          const pos = ringGeo.attributes.position;
          const uvs = ringGeo.attributes.uv;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const r = Math.sqrt(x * x + y * y);
            const u = (r - s.radius * 1.32) / (s.radius * (2.45 - 1.32));
            uvs.setXY(i, u, 0.5);
          }
          const ringMat = new THREE.MeshBasicMaterial({
            map: loadTex('saturn_ring_alpha.png'),
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.9,
            depthWrite: false,
          });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.rotation.x = Math.PI * 0.5 - 0.42;
          mesh.add(ring);
        }
      }

      pivot.add(mesh);
      this.planets.push({ mesh, pivot, orbitRadius: s.orbit, speed: s.speed, spinSpeed: s.spin });
    }
    this.solarGroup.add(this.solarOrbitsGroup);
  }

  private initGaiaGuides(): void {
    // Translucent 50, 100, 200, 300 pc shell telemetry rings
    const radii = [50, 100, 200, 300];
    for (const r of radii) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 180; i++) {
        const a = (i / 180) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const isFrontier = r === 200 || r === 300;
      const mat = new THREE.LineBasicMaterial({
        color: isFrontier ? 0xe8c170 : 0x38bdf8,
        transparent: true,
        opacity: isFrontier ? 0.28 : 0.14,
      });
      this.shellRingsGroup.add(new THREE.Line(geo, mat));
    }
    this.gaiaGroup.add(this.shellRingsGroup);

    // Galactic coordinate polar grid (hidden by default, toggleable)
    const grid = new THREE.PolarGridHelper(300, 12, 6, 96, 0x38bdf8, 0x1e293b);
    const gm = grid.material as THREE.Material;
    gm.transparent = true;
    gm.opacity = 0.22;
    grid.visible = this.showGrid;
    this.galacticGridHelper = grid;
    this.gaiaGroup.add(grid);
  }

  private initTon618(): void {
    this.ton618Mat = new THREE.ShaderMaterial({
      vertexShader: TON618_VERTEX,
      fragmentShader: TON618_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 1.0 },
        uTilt: { value: 0.24 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    this.ton618Mesh = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), this.ton618Mat);
    this.ton618Group.add(this.ton618Mesh);
  }

  private async bootDataPipeline(): Promise<void> {
    try {
      await wasmBridge.init(this.baseUrl);
      const manifest = await loadManifest(this.baseUrl);
      this.callbacks.onManifest?.(manifest);

      // Load searchable stars & SPARC galaxies in parallel with Tier 0
      const [searchable, sparc, binaries] = await Promise.all([
        loadSearchableStars(this.baseUrl),
        loadSparcGalaxies(this.baseUrl),
        loadWideBinaries(this.baseUrl).catch(() => new Float32Array(0)),
      ]);
      this.callbacks.onSearchableReady?.(searchable, sparc);
      this.buildSparcField(sparc);
      this.buildWideBinaries(binaries);

      // Progressive streaming of all 4 ESA Gaia DR4 chunks
      for (const tierInfo of manifest.tiers) {
        if (this.disposed) return;
        const chunk = await loadGaiaChunk(this.baseUrl, tierInfo.file);
        if (this.disposed) return;
        this.mountGaiaChunk(chunk);
        this.loadedStarsTotal += chunk.count;
        this.callbacks.onProgress?.(this.loadedStarsTotal, manifest.total_stars, chunk.tier);
        if (chunk.tier === 0) {
          this.callbacks.onTier0Ready?.();
        }
      }
      this.applyQualityBudget();
    } catch (err) {
      console.error('[AETERNA COSMOS] Data pipeline error:', err);
      this.callbacks.onTier0Ready?.();
    }
  }

  private mountGaiaChunk(chunk: GaiaStarChunk): void {
    const geo = new THREE.BufferGeometry();
    // Dummy position attribute so Three.js bounding sphere / draw count works cleanly
    geo.setAttribute('position', new THREE.Int16BufferAttribute(chunk.pos, 3, true));
    geo.setAttribute('aPos', new THREE.Int16BufferAttribute(chunk.pos, 3, true));
    geo.setAttribute('aVel', new THREE.Int8BufferAttribute(chunk.vel, 3, true));
    geo.setAttribute('aProps', new THREE.Uint8BufferAttribute(chunk.props, 4, true));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), chunk.maxPc + 40);

    const mat = new THREE.ShaderMaterial({
      vertexShader: GAIA_STARS_VERTEX,
      fragmentShader: GAIA_STARS_FRAGMENT,
      uniforms: {
        uMaxPc: { value: chunk.maxPc },
        uVelMax: { value: chunk.velMax },
        uTimeYears: { value: this.timeYears },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uOpacity: { value: 1.0 },
        uBrightness: { value: chunk.tier === 0 ? 0.62 : chunk.tier === 1 ? 0.28 : 0.16 },
        uSpectralFilter: { value: this.spectralFilter },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.userData.tier = chunk.tier;
    this.gaiaGroup.add(pts);
    this.gaiaTierMeshes.push(pts);
    this.gaiaMaterials.push(mat);
  }

  private buildWideBinaries(pairsFloat: Float32Array): void {
    if (pairsFloat.length < 6) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pairsFloat, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xf6c453,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.wideBinaryLines = new THREE.LineSegments(geo, mat);
    this.wideBinaryLines.visible = this.showWideBinaries;
    this.gaiaGroup.add(this.wideBinaryLines);
  }

  private buildSparcField(galaxies: SparcGalaxy[]): void {
    if (!galaxies.length) return;
    const n = galaxies.length;
    const pos = new Float32Array(n * 3);
    const sizes = new Float32Array(n);
    const hubbles = new Float32Array(n);
    const vflats = new Float32Array(n);

    for (let i = 0; i < n; i++) {
      const g = galaxies[i];
      pos[i * 3] = g.x;
      pos[i * 3 + 1] = g.y;
      pos[i * 3 + 2] = g.z;
      sizes[i] = Math.max(1.2, Math.min(6.5, Math.log10(g.lum_1e9 + 1.5) * 3.2 + g.rdisk_kpc * 0.25));
      hubbles[i] = g.hubble_type;
      vflats[i] = g.vflat_kms || 110;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aHubble', new THREE.BufferAttribute(hubbles, 1));
    geo.setAttribute('aVflat', new THREE.BufferAttribute(vflats, 1));

    this.sparcMat = new THREE.ShaderMaterial({
      vertexShader: SPARC_GALAXY_VERTEX,
      fragmentShader: SPARC_GALAXY_FRAGMENT,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uOpacity: { value: 1.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const pts = new THREE.Points(geo, this.sparcMat);
    this.sparcGroup.add(pts);

    // Mpc scale rings (25, 50, 100 Mpc)
    for (const r of [25, 50, 100]) {
      const ringPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 140; i++) {
        const a = (i / 140) * Math.PI * 2;
        ringPts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      const rGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
      const rMat = new THREE.LineBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.22 });
      this.sparcGroup.add(new THREE.Line(rGeo, rMat));
    }
  }

  private setScaleVisibility(mode: ScaleMode): void {
    this.currentScaleMode = mode;
    this.solarGroup.visible = mode === 'solar' || mode === 'gaia';
    this.gaiaGroup.visible = mode === 'solar' || mode === 'gaia';
    this.sparcGroup.visible = mode === 'sparc';
    this.ton618Group.visible = mode === 'ton618';

    if (mode === 'solar') {
      this.controls.minDistance = 0.012;
      this.controls.maxDistance = 1200;
    } else if (mode === 'gaia') {
      this.controls.minDistance = 0.05;
      this.controls.maxDistance = 1400;
    } else if (mode === 'sparc') {
      this.controls.minDistance = 5;
      this.controls.maxDistance = 420;
    } else {
      this.controls.minDistance = 2.0;
      this.controls.maxDistance = 11.0;
    }
  }

  public flyToWaypoint(wp: CosmicWaypoint, duration = 2.0): void {
    this.setScaleVisibility(wp.scaleMode);
    this.callbacks.onWaypointChange?.(wp);

    gsap.killTweensOf(this.camera.position);
    gsap.killTweensOf(this.controls.target);

    gsap.to(this.camera.position, {
      x: wp.camPos[0],
      y: wp.camPos[1],
      z: wp.camPos[2],
      duration,
      ease: 'power3.inOut',
    });
    gsap.to(this.controls.target, {
      x: wp.target[0],
      y: wp.target[1],
      z: wp.target[2],
      duration,
      ease: 'power3.inOut',
    });
  }

  public flyToPoint(x: number, y: number, z: number, mode: ScaleMode = 'gaia'): void {
    this.setScaleVisibility(mode);
    const offset = mode === 'sparc' ? 14 : 6.5;
    gsap.killTweensOf(this.camera.position);
    gsap.killTweensOf(this.controls.target);
    gsap.to(this.camera.position, {
      x: x + offset,
      y: y + offset * 0.45,
      z: z + offset,
      duration: 1.8,
      ease: 'power3.inOut',
    });
    gsap.to(this.controls.target, {
      x,
      y,
      z,
      duration: 1.8,
      ease: 'power3.inOut',
    });
  }

  public startAutoVoyage(): void {
    this.stopAutoVoyage();
    this.autoVoyageIndex = 0;
    this.flyToWaypoint(COSMIC_WAYPOINTS[0], 1.8);
    this.autoVoyageTimer = window.setInterval(() => {
      this.autoVoyageIndex = (this.autoVoyageIndex + 1) % COSMIC_WAYPOINTS.length;
      this.flyToWaypoint(COSMIC_WAYPOINTS[this.autoVoyageIndex], 2.4);
    }, 6800);
  }

  public stopAutoVoyage(): void {
    if (this.autoVoyageTimer !== null) {
      clearInterval(this.autoVoyageTimer);
      this.autoVoyageTimer = null;
    }
  }

  public setQuality(q: QualityTier): void {
    this.quality = q;
    this.applyQualityBudget();
  }

  private applyQualityBudget(): void {
    const maxTier = this.quality === 'ultra' ? 3 : this.quality === 'high' ? 1 : 0;
    for (const m of this.gaiaTierMeshes) {
      m.visible = (m.userData.tier as number) <= maxTier;
    }
  }

  public setTimeYears(years: number): void {
    this.timeYears = years;
    for (const mat of this.gaiaMaterials) {
      mat.uniforms.uTimeYears.value = years;
    }
  }

  public setSpectralFilter(filterCode: number): void {
    this.spectralFilter = filterCode;
    for (const mat of this.gaiaMaterials) {
      mat.uniforms.uSpectralFilter.value = filterCode;
    }
  }

  public setWideBinariesVisible(v: boolean): void {
    this.showWideBinaries = v;
    if (this.wideBinaryLines) this.wideBinaryLines.visible = v;
  }

  public setShellsVisible(v: boolean): void {
    this.showShells = v;
    this.shellRingsGroup.visible = v;
  }

  public setGridVisible(v: boolean): void {
    this.showGrid = v;
    if (this.galacticGridHelper) this.galacticGridHelper.visible = v;
  }

  public setOrbitsVisible(v: boolean): void {
    this.showOrbits = v;
    this.solarOrbitsGroup.visible = v;
  }

  public setBloomStrength(val: number): void {
    this.bloomPass.strength = val;
  }

  private handleResize = (): void => {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    const pr = Math.min(window.devicePixelRatio || 1, 2);
    for (const m of this.gaiaMaterials) m.uniforms.uPixelRatio.value = pr;
    if (this.sparcMat) this.sparcMat.uniforms.uPixelRatio.value = pr;
  };

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Animate Solar System
    if (this.solarGroup.visible) {
      if (this.sunMat) this.sunMat.uniforms.uTime.value = elapsed;
      if (this.earthMat) this.earthMat.uniforms.uTime.value = elapsed;
      for (const p of this.planets) {
        p.pivot.rotation.y += p.speed * dt * 0.12;
        p.mesh.rotation.y += p.spinSpeed * dt * 0.45;
      }
    }

    // Animate TON 618 Relativistic Black Hole & billboard towards camera
    if (this.ton618Group.visible && this.ton618Mat && this.ton618Mesh) {
      this.ton618Mat.uniforms.uTime.value = elapsed;
      this.ton618Mesh.quaternion.copy(this.camera.quaternion);
      const tilt = THREE.MathUtils.clamp(0.16 + Math.abs(this.camera.position.y) * 0.09, 0.14, 0.55);
      this.ton618Mat.uniforms.uTilt.value = tilt;
    }

    // Subtle rotation on SPARC extragalactic field
    if (this.sparcGroup.visible) {
      this.sparcGroup.rotation.y += dt * 0.015;
    }

    this.controls.update();
    this.composer.render();

    // Emit FPS & distance telemetry twice per second
    this.fpsFrames++;
    this.fpsAccum += dt;
    if (this.fpsAccum >= 0.5) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsFrames = 0;
      this.fpsAccum = 0;
      const dist = this.camera.position.length();
      this.callbacks.onTelemetry?.(this.currentFps, dist, this.currentScaleMode);
    }
  };

  public dispose(): void {
    this.disposed = true;
    this.stopAutoVoyage();
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
