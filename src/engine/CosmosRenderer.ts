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
  ROCKY_PLANET_FRAGMENT,
  ROCKY_PLANET_VERTEX,
  SATURN_RING_FRAGMENT,
  SATURN_RING_VERTEX,
  SUN_FRAGMENT,
  SUN_VERTEX,
} from './shaders/solarSystem.glsl';
import { STAR_CORONA_FRAGMENT, STAR_CORONA_VERTEX } from './shaders/proceduralStarSystem.glsl';
import { TON618_FRAGMENT, TON618_VERTEX } from './shaders/ton618Quasar.glsl';
import {
  MILKY_WAY_FRAGMENT,
  MILKY_WAY_VERTEX,
  SPARC_GALAXY_FRAGMENT,
  SPARC_GALAXY_VERTEX,
} from './shaders/milkyWayNebula.glsl';
import {
  ProceduralStarSystem,
  type MaterializedPlanetInfo,
  type StarSystemInput,
} from './ProceduralStarSystem';
import { pickRandomShowcaseStar, pickStarAlongRay, type PickedGaiaStar } from './starPicker';
import { COSMIC_WAYPOINTS, type CosmicWaypoint, type ScaleMode } from '../data/waypoints';

export type QualityTier = 'ultra' | 'high' | 'lite';

export interface RendererCallbacks {
  onManifest?: (m: CatalogManifest) => void;
  onSearchableReady?: (stars: SearchableStar[], galaxies: SparcGalaxy[]) => void;
  onProgress?: (loadedStars: number, totalStars: number, tier: number) => void;
  onTelemetry?: (fps: number, camDist: number, scaleMode: ScaleMode, megaZoomU: number) => void;
  onWaypointChange?: (wp: CosmicWaypoint) => void;
  onStarSelected?: (star: PickedGaiaStar, planets: MaterializedPlanetInfo[]) => void;
  onStarHovered?: (star: PickedGaiaStar | null, screenX: number, screenY: number) => void;
  onTier0Ready?: () => void;
}

interface PlanetEntry {
  name: string;
  mesh: THREE.Mesh;
  pivot: THREE.Object3D;
  orbitRadius: number;
  radius: number;
  speed: number;
  spinSpeed: number;
}

interface RockyLightTarget {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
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

  private lastFrameMs = performance.now();
  private startMs = performance.now();
  private rafId = 0;
  private disposed = false;

  // Scene scale groups
  private skyboxMesh!: THREE.Mesh;
  private solarGroup = new THREE.Group();
  private gaiaGroup = new THREE.Group();
  private milkyWayGroup = new THREE.Group();
  private sparcGroup = new THREE.Group();
  private ton618Group = new THREE.Group();
  private proceduralSystem!: ProceduralStarSystem;

  // Dynamic objects & uniforms
  private gaiaChunks: GaiaStarChunk[] = [];
  private gaiaTierMeshes: THREE.Points[] = [];
  private gaiaMaterials: THREE.ShaderMaterial[] = [];
  private wideBinaryLines: THREE.LineSegments | null = null;
  private shellRingsGroup = new THREE.Group();
  private galacticGridHelper: THREE.Object3D | null = null;
  private solarOrbitsGroup = new THREE.Group();
  private planets: PlanetEntry[] = [];
  private rockyLightTargets: RockyLightTarget[] = [];
  private earthMesh: THREE.Mesh | null = null;
  private saturnMesh: THREE.Mesh | null = null;
  private earthMat: THREE.ShaderMaterial | null = null;
  private earthAtmoMat: THREE.ShaderMaterial | null = null;
  private saturnRingMat: THREE.ShaderMaterial | null = null;
  private sunMat: THREE.ShaderMaterial | null = null;
  private sunCoronaMat: THREE.ShaderMaterial | null = null;
  private sunCoronaMesh: THREE.Mesh | null = null;
  private milkyWayMat: THREE.ShaderMaterial | null = null;
  private sparcMat: THREE.ShaderMaterial | null = null;
  private ton618Mat: THREE.ShaderMaterial | null = null;
  private ton618Mesh: THREE.Mesh | null = null;

  // Reusable scratch vector (zero GC in animate loop)
  private tmpVec = new THREE.Vector3();

  // Camera follow & pointer state
  private followTargetMesh: THREE.Object3D | null = null;
  private lastFollowPos = new THREE.Vector3();
  private pointerDownPos = { x: 0, y: 0 };
  private lastHoverMs = 0;
  private raycaster = new THREE.Raycaster();
  private ndc = new THREE.Vector2();

  // State
  private currentScaleMode: ScaleMode = 'solar';
  private quality: QualityTier = 'ultra';
  private timeYears = 0;
  private spectralFilter = -1;
  private showWideBinaries = true;
  private showShells = false;
  private showGrid = false;
  private showOrbits = false;
  private megaZoomU = 0.0;
  private megaZoomTween: gsap.core.Tween | null = null;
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
    this.initMilkyWayGalaxy();
    this.initTon618();

    this.proceduralSystem = new ProceduralStarSystem();

    this.scene.add(this.solarGroup);
    this.scene.add(this.gaiaGroup);
    this.scene.add(this.proceduralSystem.group);
    this.scene.add(this.milkyWayGroup);
    this.scene.add(this.sparcGroup);
    this.scene.add(this.ton618Group);

    this.setScaleVisibility('solar');
    // Start in True 8K Ultra-HD Low-Earth-Orbit Sunrise!
    this.focusEarthLowOrbit(0);

    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('pointerdown', this.onPointerDown);
    this.renderer.domElement.addEventListener('pointerup', this.onPointerUp);
    this.renderer.domElement.addEventListener('pointermove', this.onPointerMove);

    this.animate();
    void this.bootDataPipeline();
  }

  private getTargetPixelRatio(): number {
    return Math.min(window.devicePixelRatio || 1, this.quality === 'ultra' ? 3 : 2);
  }

  private configure8kTex(tex: THREE.Texture, isSRGB: boolean): THREE.Texture {
    tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  private initRenderer(): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const pr = this.getTargetPixelRatio();

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      logarithmicDepthBuffer: true,
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(pr);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02040a);

    this.camera = new THREE.PerspectiveCamera(48, w / h, 0.000015, 160000);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.rotateSpeed = 0.6;
    this.controls.zoomSpeed = 1.18;
    this.controls.minDistance = 0.00012;
    this.controls.maxDistance = 65000;

    // WebGL2 4x MSAA Half-Float RenderTarget for razor-clean planet limbs and 8K Saturn rings
    const msaaTarget = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      samples: 4,
    });
    this.composer = new EffectComposer(this.renderer, msaaTarget);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.28, 0.36, 0.78);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
  }

  private initSkybox(): void {
    const loader = new THREE.TextureLoader();
    const tex = this.configure8kTex(loader.load(`${this.baseUrl}textures/8k_stars_milky_way.webp`), true);
    const geo = new THREE.SphereGeometry(95000, 64, 48);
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
    const loadColorTex = (name: string) =>
      this.configure8kTex(loader.load(`${this.baseUrl}textures/${name}`), true);
    const loadLinearTex = (name: string) =>
      this.configure8kTex(loader.load(`${this.baseUrl}textures/${name}`), false);

    const sunLight = new THREE.PointLight(0xfff5e4, 3.4, 0, 0);
    this.solarGroup.add(sunLight);
    this.solarGroup.add(new THREE.AmbientLight(0x1b2844, 0.36));

    // Photorealistic 4K Sun + Camera-Facing Optical Corona Billboard
    const sunTex = loadColorTex('4k_sun.webp');
    this.sunMat = new THREE.ShaderMaterial({
      vertexShader: SUN_VERTEX,
      fragmentShader: SUN_FRAGMENT,
      uniforms: {
        uSunMap: { value: sunTex },
        uTime: { value: 0 },
      },
    });
    const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(0.011, 128, 128), this.sunMat);
    this.solarGroup.add(sunMesh);

    this.sunCoronaMat = new THREE.ShaderMaterial({
      vertexShader: STAR_CORONA_VERTEX,
      fragmentShader: STAR_CORONA_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(1.0, 0.78, 0.42) },
        uIntensity: { value: 1.12 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sunCoronaMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.072, 0.072), this.sunCoronaMat);
    this.solarGroup.add(this.sunCoronaMesh);

    const specs: Array<{
      name: string;
      radius: number;
      orbit: number;
      speed: number;
      spin: number;
      tex: string;
      normalTex?: string;
      normalScale?: number;
      atmoColor?: [number, number, number];
      atmoStrength?: number;
      isEarth?: boolean;
      hasRings?: boolean;
      angle0: number;
    }> = [
      {
        name: 'Mercury',
        radius: 0.0018,
        orbit: 0.021,
        speed: 0.28,
        spin: 0.08,
        tex: '8k_mercury.webp',
        normalTex: '4k_mercury_normal.webp',
        normalScale: 1.35,
        angle0: 0.6,
      },
      { name: 'Venus', radius: 0.0031, orbit: 0.03, speed: 0.2, spin: -0.04, tex: '4k_venus.webp', angle0: 2.1 },
      {
        name: 'Earth',
        radius: 0.0038,
        orbit: 0.043,
        speed: 0.14,
        spin: 0.22,
        tex: '8k_earth_day.webp',
        isEarth: true,
        angle0: 0.88,
      },
      {
        name: 'Mars',
        radius: 0.0024,
        orbit: 0.056,
        speed: 0.1,
        spin: 0.22,
        tex: '8k_mars.webp',
        normalTex: '4k_mars_normal.webp',
        normalScale: 1.25,
        atmoColor: [0.92, 0.46, 0.26],
        atmoStrength: 0.34,
        angle0: 3.7,
      },
      { name: 'Jupiter', radius: 0.0078, orbit: 0.078, speed: 0.055, spin: 0.45, tex: '4k_jupiter.webp', angle0: 5.1 },
      {
        name: 'Saturn',
        radius: 0.0064,
        orbit: 0.104,
        speed: 0.038,
        spin: 0.38,
        tex: '4k_saturn.webp',
        hasRings: true,
        angle0: 2.42,
      },
      { name: 'Uranus', radius: 0.0044, orbit: 0.128, speed: 0.024, spin: 0.28, tex: '2k_uranus.webp', angle0: 4.5 },
      { name: 'Neptune', radius: 0.0042, orbit: 0.15, speed: 0.018, spin: 0.26, tex: '2k_neptune.webp', angle0: 1.2 },
    ];

    for (const s of specs) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 128; i++) {
        const a = (i / 128) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * s.orbit, 0, Math.sin(a) * s.orbit));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: s.isEarth ? 0x38bdf8 : 0xe8c170,
        transparent: true,
        opacity: s.isEarth ? 0.28 : 0.14,
      });
      this.solarOrbitsGroup.add(new THREE.Line(orbitGeo, orbitMat));

      const pivot = new THREE.Object3D();
      pivot.rotation.y = s.angle0;
      this.solarGroup.add(pivot);

      let mesh: THREE.Mesh;
      if (s.isEarth) {
        const dayMap = loadColorTex('8k_earth_day.webp');
        const nightMap = loadColorTex('8k_earth_night.webp');
        const cloudsMap = loadColorTex('8k_earth_clouds.webp');
        const normalMap = loadLinearTex('4k_earth_normal.webp');

        this.earthMat = new THREE.ShaderMaterial({
          vertexShader: EARTH_VERTEX,
          fragmentShader: EARTH_FRAGMENT,
          uniforms: {
            uDayMap: { value: dayMap },
            uNightMap: { value: nightMap },
            uCloudsMap: { value: cloudsMap },
            uNormalMap: { value: normalMap },
            uSunDir: { value: new THREE.Vector3(-1, 0, 0) },
            uTime: { value: 0 },
          },
        });
        mesh = new THREE.Mesh(new THREE.SphereGeometry(s.radius, 128, 128), this.earthMat);
        mesh.position.set(s.orbit, 0, 0);
        this.earthMesh = mesh;

        this.earthAtmoMat = new THREE.ShaderMaterial({
          vertexShader: ATMOSPHERE_VERTEX,
          fragmentShader: ATMOSPHERE_FRAGMENT,
          uniforms: {
            uSunDir: { value: new THREE.Vector3(-1, 0, 0) },
            uGlowColor: { value: new THREE.Color(0.28, 0.64, 1.0) },
          },
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.FrontSide,
        });
        const atmo = new THREE.Mesh(new THREE.SphereGeometry(s.radius * 1.035, 128, 128), this.earthAtmoMat);
        mesh.add(atmo);

        // True 8K Moon + 4K Sobel crater relief
        const moonMat = new THREE.ShaderMaterial({
          vertexShader: ROCKY_PLANET_VERTEX,
          fragmentShader: ROCKY_PLANET_FRAGMENT,
          uniforms: {
            uAlbedoMap: { value: loadColorTex('8k_moon.webp') },
            uNormalMap: { value: loadLinearTex('4k_moon_normal.webp') },
            uSunDir: { value: new THREE.Vector3(-1, 0, 0) },
            uAtmoColor: { value: new THREE.Color(0, 0, 0) },
            uAtmoStrength: { value: 0.0 },
            uNormalScale: { value: 1.45 },
          },
        });
        const moon = new THREE.Mesh(new THREE.SphereGeometry(s.radius * 0.27, 128, 128), moonMat);
        moon.position.set(s.radius * 2.8, s.radius * 0.35, -s.radius * 0.9);
        mesh.add(moon);
        this.rockyLightTargets.push({ mesh: moon, mat: moonMat });
      } else if (s.normalTex) {
        // 8K Mars & 8K Mercury with 4K deterministic Sobel terminator crater/canyon relief
        const rockyMat = new THREE.ShaderMaterial({
          vertexShader: ROCKY_PLANET_VERTEX,
          fragmentShader: ROCKY_PLANET_FRAGMENT,
          uniforms: {
            uAlbedoMap: { value: loadColorTex(s.tex) },
            uNormalMap: { value: loadLinearTex(s.normalTex) },
            uSunDir: { value: new THREE.Vector3(-1, 0, 0) },
            uAtmoColor: {
              value: s.atmoColor
                ? new THREE.Color(s.atmoColor[0], s.atmoColor[1], s.atmoColor[2])
                : new THREE.Color(0, 0, 0),
            },
            uAtmoStrength: { value: s.atmoStrength ?? 0.0 },
            uNormalScale: { value: s.normalScale ?? 1.25 },
          },
        });
        mesh = new THREE.Mesh(new THREE.SphereGeometry(s.radius, 128, 128), rockyMat);
        mesh.position.set(s.orbit, 0, 0);
        this.rockyLightTargets.push({ mesh, mat: rockyMat });
      } else {
        const mat = new THREE.MeshStandardMaterial({
          map: loadColorTex(s.tex),
          roughness: 0.8,
          metalness: 0.04,
        });
        mesh = new THREE.Mesh(new THREE.SphereGeometry(s.radius, 128, 128), mat);
        mesh.position.set(s.orbit, 0, 0);
        if (s.hasRings) {
          this.saturnMesh = mesh;
          const ringGeo = new THREE.RingGeometry(s.radius * 1.32, s.radius * 2.45, 192);
          const pos = ringGeo.attributes.position;
          const uvs = ringGeo.attributes.uv;
          for (let i = 0; i < pos.count; i++) {
            const r = Math.hypot(pos.getX(i), pos.getY(i));
            uvs.setXY(i, (r - s.radius * 1.32) / (s.radius * (2.45 - 1.32)), 0.5);
          }
          const ringTex = loadColorTex('8k_saturn_ring_alpha.png');
          this.saturnRingMat = new THREE.ShaderMaterial({
            vertexShader: SATURN_RING_VERTEX,
            fragmentShader: SATURN_RING_FRAGMENT,
            uniforms: {
              uRingMap: { value: ringTex },
              uPlanetCenter: { value: new THREE.Vector3() },
              uPlanetRadius: { value: s.radius },
              uSunDir: { value: new THREE.Vector3(1, 0, 0) },
            },
            side: THREE.DoubleSide,
            transparent: true,
            depthWrite: false,
          });
          const ring = new THREE.Mesh(ringGeo, this.saturnRingMat);
          ring.rotation.x = Math.PI * 0.5 - 0.42;
          mesh.add(ring);
        }
      }

      pivot.add(mesh);
      this.planets.push({
        name: s.name,
        mesh,
        pivot,
        orbitRadius: s.orbit,
        radius: s.radius,
        speed: s.speed,
        spinSpeed: s.spin,
      });
    }
    this.solarOrbitsGroup.visible = this.showOrbits;
    this.solarGroup.add(this.solarOrbitsGroup);
  }

  private initGaiaGuides(): void {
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
    this.shellRingsGroup.visible = this.showShells;
    this.gaiaGroup.add(this.shellRingsGroup);

    const grid = new THREE.PolarGridHelper(300, 12, 6, 96, 0x38bdf8, 0x1e293b);
    const gm = grid.material as THREE.Material;
    gm.transparent = true;
    gm.opacity = 0.22;
    grid.visible = this.showGrid;
    this.galacticGridHelper = grid;
    this.gaiaGroup.add(grid);
  }

  private initMilkyWayGalaxy(): void {
    const count = 90000;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const size = new Float32Array(count);

    let s = 424242;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    const arms = 4;
    for (let i = 0; i < count; i++) {
      const isBulge = i < 18000;
      let x = 0;
      let y = 0;
      let z = 0;
      let rNorm = 0;

      if (isBulge) {
        const r = Math.pow(rand(), 1.8) * 3400;
        const th = rand() * Math.PI * 2;
        const ph = (rand() - 0.5) * Math.PI;
        x = r * Math.cos(ph) * Math.cos(th) * 1.45;
        y = r * Math.sin(ph) * 0.42;
        z = r * Math.cos(ph) * Math.sin(th) * 0.85;
        rNorm = r / 16000;
      } else {
        const arm = i % arms;
        const r = 1200 + Math.pow(rand(), 0.92) * 14800;
        rNorm = r / 16000;
        const twist = Math.log(r / 900) * 2.55;
        const spread = (rand() - 0.5) * (0.42 + rNorm * 0.55);
        const angle = (arm / arms) * Math.PI * 2 + twist + spread;
        x = Math.cos(angle) * r + (rand() - 0.5) * 650;
        z = Math.sin(angle) * r + (rand() - 0.5) * 650;
        y = (rand() - 0.5) * (950 * Math.exp(-rNorm * 1.8) + 220);
      }

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      if (isBulge || rNorm < 0.22) {
        col[i * 3] = 1.0;
        col[i * 3 + 1] = 0.86;
        col[i * 3 + 2] = 0.62;
      } else {
        const hot = rand();
        col[i * 3] = hot > 0.65 ? 0.56 : 0.84;
        col[i * 3 + 1] = hot > 0.65 ? 0.78 : 0.88;
        col[i * 3 + 2] = 1.0;
      }
      size[i] = isBulge ? 1.8 + rand() * 2.2 : 1.0 + rand() * 2.4;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));

    this.milkyWayMat = new THREE.ShaderMaterial({
      vertexShader: MILKY_WAY_VERTEX,
      fragmentShader: MILKY_WAY_FRAGMENT,
      uniforms: {
        uPixelRatio: { value: this.getTargetPixelRatio() },
        uOpacity: { value: 1.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.milkyWayGroup.add(new THREE.Points(geo, this.milkyWayMat));

    const beaconPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      beaconPts.push(new THREE.Vector3(8178 + Math.cos(a) * 520, 0, Math.sin(a) * 520));
    }
    const beaconGeo = new THREE.BufferGeometry().setFromPoints(beaconPts);
    const beaconMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
    this.milkyWayGroup.add(new THREE.Line(beaconGeo, beaconMat));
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

  private focusEarthLowOrbit(duration = 1.6): void {
    if (!this.earthMesh) return;
    this.solarGroup.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    this.earthMesh.getWorldPosition(wp);
    this.followTargetMesh = this.earthMesh;
    this.lastFollowPos.copy(wp);

    const toSun = wp.clone().negate().normalize();
    const side = new THREE.Vector3(-toSun.z, 0.24, toSun.x).normalize();
    // 3/4 sunlit terminator framing: showcases 8K Blue Marble continents, Sobel relief, cloud shadows, ocean glint + Black Marble night crescent
    const camGoal = wp.clone().addScaledVector(side, 0.0084).addScaledVector(toSun, 0.0056);

    if (duration <= 0) {
      this.camera.position.copy(camGoal);
      this.controls.target.copy(wp);
      this.controls.update();
    } else {
      gsap.killTweensOf(this.camera.position);
      gsap.killTweensOf(this.controls.target);
      gsap.to(this.camera.position, { x: camGoal.x, y: camGoal.y, z: camGoal.z, duration, ease: 'power3.inOut' });
      gsap.to(this.controls.target, { x: wp.x, y: wp.y, z: wp.z, duration, ease: 'power3.inOut' });
    }
  }

  private focusSaturnRings(duration = 1.8): void {
    if (!this.saturnMesh) return;
    this.solarGroup.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    this.saturnMesh.getWorldPosition(wp);
    this.followTargetMesh = this.saturnMesh;
    this.lastFollowPos.copy(wp);

    // Frame Saturn from elevated 3/4 angle so sunlit disk + analytic umbra shadow on 8K rings are crystal clear
    const toSun = wp.clone().negate().normalize();
    const side = new THREE.Vector3(-toSun.z, 0.36, toSun.x).normalize();
    const camGoal = wp.clone().addScaledVector(side, 0.022).addScaledVector(toSun, 0.011);

    if (duration <= 0) {
      this.camera.position.copy(camGoal);
      this.controls.target.copy(wp);
      this.controls.update();
    } else {
      gsap.killTweensOf(this.camera.position);
      gsap.killTweensOf(this.controls.target);
      gsap.to(this.camera.position, { x: camGoal.x, y: camGoal.y, z: camGoal.z, duration, ease: 'power3.inOut' });
      gsap.to(this.controls.target, { x: wp.x, y: wp.y, z: wp.z, duration, ease: 'power3.inOut' });
    }
  }

  private async bootDataPipeline(): Promise<void> {
    try {
      await wasmBridge.init(this.baseUrl);
      const manifest = await loadManifest(this.baseUrl);
      this.callbacks.onManifest?.(manifest);

      const [searchable, sparc, binaries] = await Promise.all([
        loadSearchableStars(this.baseUrl),
        loadSparcGalaxies(this.baseUrl),
        loadWideBinaries(this.baseUrl).catch(() => new Float32Array(0)),
      ]);
      this.callbacks.onSearchableReady?.(searchable, sparc);
      this.buildSparcField(sparc);
      this.buildWideBinaries(binaries);

      for (const tierInfo of manifest.tiers) {
        if (this.disposed) return;
        const chunk = await loadGaiaChunk(this.baseUrl, tierInfo.file);
        if (this.disposed) return;
        this.gaiaChunks.push(chunk);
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
        uPixelRatio: { value: this.getTargetPixelRatio() },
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
      opacity: 0.45,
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
      sizes[i] = Math.max(1.4, Math.min(7.5, Math.log10(g.lum_1e9 + 1.5) * 3.4 + g.rdisk_kpc * 0.28));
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
        uPixelRatio: { value: this.getTargetPixelRatio() },
        uOpacity: { value: 1.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sparcGroup.add(new THREE.Points(geo, this.sparcMat));

    const webPts: number[] = [];
    for (let i = 0; i < n; i++) {
      const a = galaxies[i];
      let links = 0;
      for (let j = i + 1; j < n && links < 2; j++) {
        const b = galaxies[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (d < 16.0) {
          webPts.push(a.x, a.y, a.z, b.x, b.y, b.z);
          links++;
        }
      }
    }
    if (webPts.length > 0) {
      const wGeo = new THREE.BufferGeometry();
      wGeo.setAttribute('position', new THREE.Float32BufferAttribute(webPts, 3));
      const wMat = new THREE.LineBasicMaterial({
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.sparcGroup.add(new THREE.LineSegments(wGeo, wMat));
    }
  }

  private setScaleVisibility(mode: ScaleMode): void {
    this.currentScaleMode = mode;
    this.solarGroup.visible = mode === 'solar' || mode === 'gaia';
    this.gaiaGroup.visible = mode === 'solar' || mode === 'gaia';
    this.milkyWayGroup.visible = mode === 'milkyway';
    this.sparcGroup.visible = mode === 'sparc';
    this.ton618Group.visible = mode === 'ton618';
    if (mode !== 'gaia') this.proceduralSystem.group.visible = false;

    if (mode === 'solar' || mode === 'gaia') {
      this.controls.minDistance = 0.00012;
      this.controls.maxDistance = 1600;
    } else if (mode === 'milkyway') {
      this.controls.minDistance = 1200;
      this.controls.maxDistance = 65000;
    } else if (mode === 'sparc') {
      this.controls.minDistance = 4;
      this.controls.maxDistance = 420;
    } else {
      this.controls.minDistance = 2.0;
      this.controls.maxDistance = 11.0;
    }
  }

  public materializeAndFlyToStar(star: StarSystemInput, pickedMeta?: PickedGaiaStar, duration = 2.0): void {
    this.stopViralMegaZoom();
    this.followTargetMesh = null;
    this.setScaleVisibility('gaia');
    this.proceduralSystem.materialize(star);

    const r = this.proceduralSystem.starRadius;
    // Pull back slightly further when viewing multi-planet confirmed NASA systems (e.g. TRAPPIST-1's 7 worlds)
    const distMul = this.proceduralSystem.planets.length >= 5 ? 6.6 : this.proceduralSystem.planets.length > 0 ? 5.2 : 4.2;
    const camGoal = new THREE.Vector3(star.x + r * distMul, star.y + r * (distMul * 0.44), star.z + r * (distMul * 1.08));

    if (duration <= 0) {
      this.camera.position.copy(camGoal);
      this.controls.target.set(star.x, star.y, star.z);
      this.controls.update();
    } else {
      gsap.killTweensOf(this.camera.position);
      gsap.killTweensOf(this.controls.target);
      gsap.to(this.camera.position, { x: camGoal.x, y: camGoal.y, z: camGoal.z, duration, ease: 'power3.inOut' });
      gsap.to(this.controls.target, { x: star.x, y: star.y, z: star.z, duration, ease: 'power3.inOut' });
    }

    const meta: PickedGaiaStar = pickedMeta ?? {
      name: star.name,
      tier: 0,
      index: 0,
      x: star.x,
      y: star.y,
      z: star.z,
      distPc: star.distPc,
      bpRp: star.bpRp,
      absMg: star.absMg,
      appG: star.absMg,
      flags: star.isBinary ? 4 : 0,
      spectral: 'Star',
      isBinary: Boolean(star.isBinary),
    };
    this.callbacks.onStarSelected?.(meta, this.proceduralSystem.planets);
  }

  public flyToMaterializedPlanet(planetIndex: number, duration = 1.6): void {
    const p = this.proceduralSystem.planets[planetIndex];
    if (!p) return;
    this.proceduralSystem.group.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    p.mesh.getWorldPosition(wp);
    this.followTargetMesh = p.mesh;
    this.lastFollowPos.copy(wp);

    const offset = p.radius * 3.4;
    const camGoal = wp.clone().add(new THREE.Vector3(offset, offset * 0.4, offset));
    gsap.killTweensOf(this.camera.position);
    gsap.killTweensOf(this.controls.target);
    gsap.to(this.camera.position, { x: camGoal.x, y: camGoal.y, z: camGoal.z, duration, ease: 'power3.inOut' });
    gsap.to(this.controls.target, { x: wp.x, y: wp.y, z: wp.z, duration, ease: 'power3.inOut' });
  }

  public flyToRandomRealStar(): void {
    const picked = pickRandomShowcaseStar(this.gaiaChunks);
    if (!picked) return;
    this.materializeAndFlyToStar(
      {
        name: picked.name,
        x: picked.x,
        y: picked.y,
        z: picked.z,
        bpRp: picked.bpRp,
        absMg: picked.absMg,
        distPc: picked.distPc,
        isBinary: picked.isBinary,
      },
      picked,
      1.9
    );
  }

  public flyToWaypoint(wp: CosmicWaypoint, duration = 2.0): void {
    this.stopViralMegaZoom();
    this.followTargetMesh = null;
    this.callbacks.onWaypointChange?.(wp);

    if (wp.id === 'solar-earth') {
      this.setScaleVisibility('solar');
      this.focusEarthLowOrbit(duration);
      return;
    }
    if (wp.id === 'saturn-rings') {
      this.setScaleVisibility('solar');
      this.focusSaturnRings(duration);
      return;
    }
    if (wp.materializeStar) {
      this.materializeAndFlyToStar(
        {
          name: wp.nameEn,
          x: wp.target[0],
          y: wp.target[1],
          z: wp.target[2],
          bpRp: wp.telemetry.bpRp ?? 0.8,
          absMg: wp.telemetry.absMg ?? 4.5,
          distPc: wp.telemetry.distPc ?? 5.0,
          isBinary: wp.isBinary,
          confirmedSystemId: wp.confirmedSystemId,
        },
        undefined,
        duration
      );
      return;
    }

    this.setScaleVisibility(wp.scaleMode);
    if (duration <= 0) {
      this.camera.position.set(wp.camPos[0], wp.camPos[1], wp.camPos[2]);
      this.controls.target.set(wp.target[0], wp.target[1], wp.target[2]);
      this.controls.update();
    } else {
      gsap.killTweensOf(this.camera.position);
      gsap.killTweensOf(this.controls.target);
      gsap.to(this.camera.position, { x: wp.camPos[0], y: wp.camPos[1], z: wp.camPos[2], duration, ease: 'power3.inOut' });
      gsap.to(this.controls.target, { x: wp.target[0], y: wp.target[1], z: wp.target[2], duration, ease: 'power3.inOut' });
    }
  }

  public setMegaZoomLog(u: number): void {
    const clamped = Math.max(0, Math.min(1, u));
    this.megaZoomU = clamped;
    gsap.killTweensOf(this.camera.position);
    gsap.killTweensOf(this.controls.target);

    if (clamped < 0.14) {
      this.setScaleVisibility('solar');
      if (this.earthMesh) {
        this.solarGroup.updateMatrixWorld(true);
        const ep = new THREE.Vector3();
        this.earthMesh.getWorldPosition(ep);
        const f = clamped / 0.14;
        const dist = 0.0105 * Math.pow(18.0, f);
        const tgt = ep.clone().lerp(new THREE.Vector3(0, 0, 0), f);
        this.followTargetMesh = f < 0.25 ? this.earthMesh : null;
        this.lastFollowPos.copy(ep);
        this.controls.target.copy(tgt);
        this.camera.position.set(tgt.x + dist * 0.72, tgt.y + dist * 0.36, tgt.z + dist * 0.72);
      }
    } else if (clamped < 0.56) {
      this.followTargetMesh = null;
      this.setScaleVisibility('gaia');
      const f = (clamped - 0.14) / 0.42;
      const dist = 0.22 * Math.pow(2400.0, f);
      this.controls.target.set(0, 0, 0);
      this.camera.position.set(dist * 0.65, dist * 0.38, dist * 0.68);
    } else if (clamped < 0.78) {
      this.followTargetMesh = null;
      this.setScaleVisibility('milkyway');
      const f = (clamped - 0.56) / 0.22;
      const dist = 6000 * Math.pow(5.5, f);
      this.controls.target.set(0, 0, 0);
      this.camera.position.set(dist * 0.62, dist * 0.48, dist * 0.68);
    } else if (clamped < 0.92) {
      this.followTargetMesh = null;
      this.setScaleVisibility('sparc');
      const f = (clamped - 0.78) / 0.14;
      const dist = 35 * Math.pow(5.2, f);
      this.controls.target.set(0, 0, 0);
      this.camera.position.set(dist * 0.62, dist * 0.42, dist * 0.72);
    } else {
      this.followTargetMesh = null;
      this.setScaleVisibility('ton618');
      const f = (clamped - 0.92) / 0.08;
      const dist = 7.5 - f * 3.3;
      this.controls.target.set(0, 0, 0);
      this.camera.position.set(0, 0.55, dist);
    }
    this.controls.update();
  }

  public startViralMegaZoom(): void {
    this.stopAutoVoyage();
    this.stopViralMegaZoom();
    const state = { u: this.megaZoomU >= 0.98 ? 0 : this.megaZoomU };
    this.megaZoomTween = gsap.to(state, {
      u: 1.0,
      duration: 24 * (1 - state.u) + 1.5,
      ease: 'none',
      onUpdate: () => this.setMegaZoomLog(state.u),
      onComplete: () => {
        this.megaZoomTween = null;
      },
    });
  }

  public stopViralMegaZoom(): void {
    if (this.megaZoomTween) {
      this.megaZoomTween.kill();
      this.megaZoomTween = null;
    }
  }

  public startAutoVoyage(): void {
    this.stopViralMegaZoom();
    this.stopAutoVoyage();
    this.autoVoyageIndex = 0;
    this.flyToWaypoint(COSMIC_WAYPOINTS[0], 1.8);
    this.autoVoyageTimer = window.setInterval(() => {
      this.autoVoyageIndex = (this.autoVoyageIndex + 1) % COSMIC_WAYPOINTS.length;
      this.flyToWaypoint(COSMIC_WAYPOINTS[this.autoVoyageIndex], 2.4);
    }, 6500);
  }

  public stopAutoVoyage(): void {
    if (this.autoVoyageTimer !== null) {
      clearInterval(this.autoVoyageTimer);
      this.autoVoyageTimer = null;
    }
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) > 5) return;
    if (this.currentScaleMode !== 'solar' && this.currentScaleMode !== 'gaia') return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);

    // 1. Check materialized confirmed NASA exoplanets first
    if (this.proceduralSystem.group.visible && this.proceduralSystem.planets.length > 0) {
      const pMeshes = this.proceduralSystem.planets.map((p) => p.mesh);
      const hits = this.raycaster.intersectObjects(pMeshes, false);
      if (hits.length > 0) {
        const idx = pMeshes.indexOf(hits[0].object as THREE.Mesh);
        if (idx >= 0) {
          this.flyToMaterializedPlanet(idx);
          return;
        }
      }
    }

    // 2. Check all 1,850,384 real ESA Gaia DR4 stars via sub-3ms LUT ray-cone picker!
    const picked = pickStarAlongRay(
      this.gaiaChunks,
      this.raycaster.ray.origin,
      this.raycaster.ray.direction,
      this.timeYears,
      4,
      0.018
    );
    if (picked) {
      this.materializeAndFlyToStar(
        {
          name: picked.name,
          x: picked.x,
          y: picked.y,
          z: picked.z,
          bpRp: picked.bpRp,
          absMg: picked.absMg,
          distPc: picked.distPc,
          isBinary: picked.isBinary,
        },
        picked,
        1.8
      );
    }
  };

  private onPointerMove = (e: PointerEvent): void => {
    const now = performance.now();
    if (now - this.lastHoverMs < 85) return;
    this.lastHoverMs = now;
    if (this.currentScaleMode !== 'gaia' && this.currentScaleMode !== 'solar') {
      this.callbacks.onStarHovered?.(null, 0, 0);
      return;
    }
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);

    const hovered = pickStarAlongRay(
      this.gaiaChunks,
      this.raycaster.ray.origin,
      this.raycaster.ray.direction,
      this.timeYears,
      2,
      0.014
    );
    this.callbacks.onStarHovered?.(hovered, e.clientX, e.clientY);
  };

  public setQuality(q: QualityTier): void {
    this.quality = q;
    const pr = this.getTargetPixelRatio();
    this.renderer.setPixelRatio(pr);
    this.composer.setPixelRatio(pr);
    for (const m of this.gaiaMaterials) m.uniforms.uPixelRatio.value = pr;
    if (this.milkyWayMat) this.milkyWayMat.uniforms.uPixelRatio.value = pr;
    if (this.sparcMat) this.sparcMat.uniforms.uPixelRatio.value = pr;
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
    for (const mat of this.gaiaMaterials) mat.uniforms.uTimeYears.value = years;
  }

  public setSpectralFilter(filterCode: number): void {
    this.spectralFilter = filterCode;
    for (const mat of this.gaiaMaterials) mat.uniforms.uSpectralFilter.value = filterCode;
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
    const pr = this.getTargetPixelRatio();
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    for (const m of this.gaiaMaterials) m.uniforms.uPixelRatio.value = pr;
    if (this.milkyWayMat) this.milkyWayMat.uniforms.uPixelRatio.value = pr;
    if (this.sparcMat) this.sparcMat.uniforms.uPixelRatio.value = pr;
  };

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const nowMs = performance.now();
    const dt = Math.min((nowMs - this.lastFrameMs) * 0.001, 0.05);
    this.lastFrameMs = nowMs;
    const elapsed = (nowMs - this.startMs) * 0.001;

    if (this.solarGroup.visible) {
      if (this.sunMat) this.sunMat.uniforms.uTime.value = elapsed;
      if (this.sunCoronaMat) this.sunCoronaMat.uniforms.uTime.value = elapsed;
      if (this.sunCoronaMesh) this.sunCoronaMesh.quaternion.copy(this.camera.quaternion);
      if (this.earthMat) this.earthMat.uniforms.uTime.value = elapsed;

      for (const p of this.planets) {
        p.pivot.rotation.y += p.speed * dt * 0.04;
        p.mesh.rotation.y += p.spinSpeed * dt * 0.35;
      }

      this.solarGroup.updateMatrixWorld(true);

      // Live physically-accurate Sun direction vector for 8K Earth day/night terminator & Sobel mountain relief
      if (this.earthMesh && this.earthMat && this.earthAtmoMat) {
        this.earthMesh.getWorldPosition(this.tmpVec);
        const sunDir = this.tmpVec.negate().normalize();
        this.earthMat.uniforms.uSunDir.value.copy(sunDir);
        this.earthAtmoMat.uniforms.uSunDir.value.copy(sunDir);
      }

      // Live Sun direction vector for 8K Moon, 8K Mars & 8K Mercury Sobel relief shaders
      for (const rocky of this.rockyLightTargets) {
        rocky.mesh.getWorldPosition(this.tmpVec);
        rocky.mat.uniforms.uSunDir.value.copy(this.tmpVec).negate().normalize();
      }

      // Live Saturn world center & Sun direction for analytic planetary umbra shadow on 8K Cassini rings
      if (this.saturnMesh && this.saturnRingMat) {
        this.saturnMesh.getWorldPosition(this.tmpVec);
        this.saturnRingMat.uniforms.uPlanetCenter.value.copy(this.tmpVec);
        this.saturnRingMat.uniforms.uSunDir.value.copy(this.tmpVec).negate().normalize();
      }
    }

    // Update materialized real Gaia DR4 star & confirmed NASA exoplanets
    this.proceduralSystem.update(dt, elapsed, this.camera.quaternion);

    // Track orbiting planet smoothly when in Low Planetary Orbit
    if (this.followTargetMesh) {
      this.scene.updateMatrixWorld(true);
      const curPos = new THREE.Vector3();
      this.followTargetMesh.getWorldPosition(curPos);
      const delta = curPos.clone().sub(this.lastFollowPos);
      this.camera.position.add(delta);
      this.controls.target.add(delta);
      this.lastFollowPos.copy(curPos);
    }

    if (this.milkyWayGroup.visible) {
      this.milkyWayGroup.rotation.y += dt * 0.012;
    }

    if (this.ton618Group.visible && this.ton618Mat && this.ton618Mesh) {
      this.ton618Mat.uniforms.uTime.value = elapsed;
      this.ton618Mesh.quaternion.copy(this.camera.quaternion);
      const tilt = THREE.MathUtils.clamp(0.16 + Math.abs(this.camera.position.y) * 0.09, 0.14, 0.55);
      this.ton618Mat.uniforms.uTilt.value = tilt;
    }

    if (this.sparcGroup.visible) {
      this.sparcGroup.rotation.y += dt * 0.014;
    }

    this.controls.update();
    this.composer.render();

    this.fpsFrames++;
    this.fpsAccum += dt;
    if (this.fpsAccum >= 0.45) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsFrames = 0;
      this.fpsAccum = 0;
      const dist = this.camera.position.distanceTo(this.controls.target);
      this.callbacks.onTelemetry?.(this.currentFps, dist, this.currentScaleMode, this.megaZoomU);
    }
  };

  public dispose(): void {
    this.disposed = true;
    this.stopAutoVoyage();
    this.stopViralMegaZoom();
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this.onPointerUp);
    this.renderer.domElement.removeEventListener('pointermove', this.onPointerMove);
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
