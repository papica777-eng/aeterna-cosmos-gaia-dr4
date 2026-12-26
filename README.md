# AETERNA COSMOS — 1.85M Real ESA Gaia DR4 3D Observatory

[![Live on GitHub Pages](https://img.shields.io/badge/Live%20Observatory-GitHub%20Pages-38bdf8?style=flat-square&logo=github)](https://papica777-eng.github.io/aeterna-cosmos-gaia-dr4/)
[![ESA Gaia DR4](https://img.shields.io/badge/ESA%20Gaia%20DR4-1%2C850%2C384%20Real%20Stars-e8c170?style=flat-square)](https://doi.org/10.5281/zenodo.25443409)
[![SPARC 175](https://img.shields.io/badge/SPARC-175%20Galaxies-a855f7?style=flat-square)](https://doi.org/10.5281/zenodo.25386539)
[![Stack](https://img.shields.io/badge/Stack-Astro%205%20%2B%20Svelte%205%20%2B%20Rust%2FWASM%20%2B%20WebGL2-34d399?style=flat-square)](https://papica777-eng.github.io/aeterna-cosmos-gaia-dr4/)

**Chief Architect:** Dimitar Stavrev Prodromov ([ORCID 0009-0004-8070-1348](https://orcid.org/0009-0004-8070-1348))

**Live Interactive 3D Observatory:** https://papica777-eng.github.io/aeterna-cosmos-gaia-dr4/

---

## Overview

**AETERNA COSMOS** is a cinema-grade, browser-native WebGL2 + Rust/WebAssembly 3D cosmic observatory streaming **100% of 1,850,384 real ESA Gaia DR4 stars** (`0–300 pc` / `0–978 light-years`, 96 HEALPix tiles, zero dropped rows) alongside:

- **4K Solar System & Earth Shader**: Day/night terminator with golden city lights, moving cloud deck, Rayleigh Fresnel blue atmosphere, animated solar photosphere, and 4K Saturn with Cassini rings.
- **1,850,384 Real ESA Gaia DR4 Stars (`0–300 pc`)**: Progressive 4-tier streaming (`gaia_t0..t3.bin.gz`, signed-sqrt `Int16` GPU packing), true Planckian blackbody spectral colors (`BP − RP`), Airy-disk + 4-point JWST diffraction spikes, **±100,000-year 3D Proper Motion Time-Warp**, and live **64×64 Hertzsprung–Russell Diagram**.
- **2,492 Real M52 v5.1 Wide-Binary Gravitational Filaments** ([Zenodo DOI 10.5281/zenodo.25443409](https://doi.org/10.5281/zenodo.25443409)).
- **175 Real SPARC Disk Galaxies** (`3–130 Mpc`, Lelli, McGaugh & Schombert 2016; [Zenodo DOI 10.5281/zenodo.25386539](https://doi.org/10.5281/zenodo.25386539)).
- **TON 618 Ultramassive Quasar (`40.7–66.0 × 10⁹ M☉`)**: Custom relativistic GLSL Kerr black hole shader with Doppler-beamed accretion disk, Einstein lensing ring, twin polar jets, and live **Rust/WASM 5-Theorem Relativistic & LQG Proof Engine** (`8.7 KB` `wasm32-unknown-unknown` binary).

## Controls

- **Drag / Scroll / Right-Drag**: Orbit, zoom, pan across 10 orders of magnitude.
- **`1`–`0` Keys**: Instant cinematic camera flight across all 10 Cosmic Voyage waypoints.
- **`Space`**: Toggle Auto-Voyage Cinema Tour.
- **`/`**: Open Cosmic Catalog Search (2,000+ bright/named Gaia DR4 stars, planets, 175 SPARC galaxies, TON 618).
- **`H`**: Toggle Cinema Full-Screen (hide/show HUD).
- **`EN | BG`**: Instant English / Bulgarian interface switch.

## License & Data Attribution

- Engine & Visualization: **CC BY-NC-ND 4.0 + PSRL v2.0** (Dimitar Stavrev Prodromov, AETERNA).
- Stellar Data: **ESA Gaia DR4** TAP Archive (`gaiadr4`).
- Galaxy Data: **SPARC** (Lelli, McGaugh & Schombert 2016).
- Planetary Textures: NASA / Solar System Scope (CC BY 4.0).

