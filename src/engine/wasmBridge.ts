export interface Ton618Metrics {
  rsAu: number;
  rsKm: number;
  tidalG: number;
  freeFallRsDays: number;
  freeFallInfDays: number;
  hawkingTempK: number;
  lqgAreaGapM2: number;
  lqgBounceM: number;
  log10BoussoQubits: number;
  mssScramblingDays: number;
  gjwDeltaV: number;
}

export interface WideBinaryMetrics {
  aNewton: number;
  aOverA0: number;
  vCircKms: number;
  mondBoost: number;
  gaiaDr4ObservedRatio: number;
}

export interface StarPhysicsMetrics {
  tEffK: number;
  luminositySolar: number;
  radiusSolar: number;
  parallaxMas: number;
}

export interface SparcRarMetrics {
  gObs: number;
  boostRatio: number;
}

interface WasmExports {
  memory: WebAssembly.Memory;
  get_out_ptr(): number;
  compute_ton618(massBillions: number, probeRRs: number): number;
  compute_wide_binary_gravity(sepAu: number, mTotMsun: number): number;
  compute_star_physics(bpRp: number, absMg: number, distPc: number): number;
  compute_sparc_rar(gBarSi: number): number;
}

class CosmosWasmBridge {
  private exports: WasmExports | null = null;
  private readyPromise: Promise<boolean> | null = null;
  public isWasmActive = false;

  public async init(baseUrl: string): Promise<boolean> {
    if (this.readyPromise) return this.readyPromise;
    this.readyPromise = (async () => {
      try {
        const url = `${baseUrl}wasm/aeterna_cosmos_wasm.wasm`;
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`WASM HTTP ${resp.status}`);
        let instance: WebAssembly.Instance;
        if (typeof WebAssembly.instantiateStreaming === 'function') {
          try {
            const res = await WebAssembly.instantiateStreaming(resp.clone(), {});
            instance = res.instance;
          } catch {
            const buf = await resp.arrayBuffer();
            const res = await WebAssembly.instantiate(buf, {});
            instance = res.instance;
          }
        } else {
          const buf = await resp.arrayBuffer();
          const res = await WebAssembly.instantiate(buf, {});
          instance = res.instance;
        }
        this.exports = instance.exports as unknown as WasmExports;
        this.isWasmActive = true;
        return true;
      } catch (err) {
        console.warn('[AETERNA WASM] Falling back to JS mirror:', err);
        this.isWasmActive = false;
        return false;
      }
    })();
    return this.readyPromise;
  }

  private readOut(count: number): Float64Array {
    if (!this.exports) return new Float64Array(count);
    const ptr = this.exports.get_out_ptr();
    return new Float64Array(this.exports.memory.buffer, ptr, count);
  }

  public evalTon618(massBillions: number, probeRRs: number): Ton618Metrics {
    if (this.exports) {
      const n = this.exports.compute_ton618(massBillions, probeRRs);
      const o = this.readOut(n);
      return {
        rsAu: o[0],
        rsKm: o[1],
        tidalG: o[2],
        freeFallRsDays: o[3],
        freeFallInfDays: o[4],
        hawkingTempK: o[5],
        lqgAreaGapM2: o[6],
        lqgBounceM: o[7],
        log10BoussoQubits: o[8],
        mssScramblingDays: o[9],
        gjwDeltaV: o[10],
      };
    }
    const rsAu = massBillions * 19.73;
    return {
      rsAu,
      rsKm: rsAu * 1.496e8,
      tidalG: (1.14e-12 * Math.pow(40.7 / massBillions, 2)) / Math.pow(Math.max(1.001, probeRRs), 3),
      freeFallRsDays: 7.29 * (massBillions / 40.7),
      freeFallInfDays: 3.09 * (massBillions / 40.7),
      hawkingTempK: 1.52e-18 * (40.7 / massBillions),
      lqgAreaGapM2: 1.35056081e-69,
      lqgBounceM: 2.09e-19 * Math.cbrt(massBillions / 40.7),
      log10BoussoQubits: 98.4 + 2 * Math.log10(massBillions / 40.7),
      mssScramblingDays: 2099.39 * (massBillions / 40.7),
      gjwDeltaV: -3.133285,
    };
  }

  public evalWideBinary(sepAu: number, mTotMsun = 1.6): WideBinaryMetrics {
    if (this.exports) {
      const n = this.exports.compute_wide_binary_gravity(sepAu, mTotMsun);
      const o = this.readOut(n);
      return {
        aNewton: o[0],
        aOverA0: o[1],
        vCircKms: o[2],
        mondBoost: o[3],
        gaiaDr4ObservedRatio: o[4],
      };
    }
    const r = Math.max(1, sepAu) * 1.495978707e11;
    const aN = (6.6743e-11 * mTotMsun * 1.98847e30) / (r * r);
    const x = aN / 1.2e-10;
    return {
      aNewton: aN,
      aOverA0: x,
      vCircKms: Math.sqrt((887.128 * mTotMsun) / Math.max(1, sepAu)),
      mondBoost: x < 1 ? 1.196 : 1 + 0.196 / (1 + x),
      gaiaDr4ObservedRatio: x < 1 ? 1.054 : 1.002,
    };
  }

  public evalStarPhysics(bpRp: number, absMg: number, distPc: number): StarPhysicsMetrics {
    if (this.exports) {
      const n = this.exports.compute_star_physics(bpRp, absMg, distPc);
      const o = this.readOut(n);
      return {
        tEffK: o[0],
        luminositySolar: o[1],
        radiusSolar: o[2],
        parallaxMas: o[3],
      };
    }
    const c = Math.max(-0.4, Math.min(4.5, bpRp));
    const tEff = 4600 * (1 / (0.92 * c + 1.7) + 1 / (0.92 * c + 0.62));
    const lum = Math.pow(10, 0.4 * (4.67 - absMg));
    return {
      tEffK: tEff,
      luminositySolar: lum,
      radiusSolar: Math.sqrt(lum) * Math.pow(5772 / tEff, 2),
      parallaxMas: 1000 / Math.max(0.1, distPc),
    };
  }

  public evalSparcRar(gBarSi: number): SparcRarMetrics {
    if (this.exports) {
      const n = this.exports.compute_sparc_rar(gBarSi);
      const o = this.readOut(n);
      return { gObs: o[0], boostRatio: o[1] };
    }
    const g = Math.max(1e-14, gBarSi);
    const gObs = g / Math.max(1e-12, 1 - Math.exp(-Math.sqrt(g / 1.2e-10)));
    return { gObs, boostRatio: gObs / g };
  }
}

export const wasmBridge = new CosmosWasmBridge();

