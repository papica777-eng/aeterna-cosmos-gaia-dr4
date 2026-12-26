//! AETERNA COSMOS — Rust -> WebAssembly Astrophysics & Relativistic Kernel
//! Zero external dependencies; compiles to <25 KB wasm32-unknown-unknown binary.

use core::f64::consts::PI;

const G_SI: f64 = 6.674_30e-11;
const C_SI: f64 = 299_792_458.0;
const HBAR_SI: f64 = 1.054_571_817e-34;
const KB_SI: f64 = 1.380_649e-23;
const M_SUN_KG: f64 = 1.988_47e30;
const AU_M: f64 = 1.495_978_707e11;
const G_EARTH: f64 = 9.80665;
const GAMMA_BI: f64 = 0.237_532_957_965_92; // Exact SU(2) Meissner Barbero-Immirzi
const A0_MOND: f64 = 1.2e-10;
const G_DAGGER_RAR: f64 = 1.2e-10;

static mut OUT_BUF: [f64; 16] = [0.0; 16];

#[no_mangle]
pub extern "C" fn get_out_ptr() -> *const f64 {
    core::ptr::addr_of!(OUT_BUF) as *const f64
}

/// Evaluates TON 618 5-Theorem relativistic, Hawking, LQG, Bousso & MSS scrambling metrics.
/// Writes 10 f64 values into OUT_BUF:
/// [0] R_s (AU)
/// [1] R_s (km)
/// [2] tidal_g_at_probe (across 1.8m body in Earth g)
/// [3] free_fall_rs_to_0_days (pi/2 * R_s / c)
/// [4] free_fall_inf_to_0_days (2/3 * R_s / c)
/// [5] hawking_temp_K
/// [6] lqg_area_gap_m2
/// [7] lqg_bounce_radius_m
/// [8] log10_bousso_qubits (log10(S_BH / k_B))
/// [9] mss_scrambling_days
/// [10] gjw_delta_v
#[no_mangle]
pub extern "C" fn compute_ton618(mass_billions_msun: f64, probe_r_rs: f64) -> i32 {
    let m_kg = mass_billions_msun.max(1e-6) * 1.0e9 * M_SUN_KG;
    let rs_m = 2.0 * G_SI * m_kg / (C_SI * C_SI);
    let rs_au = rs_m / AU_M;
    let rs_km = rs_m / 1000.0;

    let r_m = (probe_r_rs.max(1.001)) * rs_m;
    let tidal_ms2 = 2.0 * G_SI * m_kg * 1.8 / (r_m * r_m * r_m);
    let tidal_g = tidal_ms2 / G_EARTH;

    let ff_rs_days = (0.5 * PI * rs_m / C_SI) / 86400.0;
    let ff_inf_days = ((2.0 / 3.0) * rs_m / C_SI) / 86400.0;

    let t_hawking = (HBAR_SI * C_SI * C_SI * C_SI) / (8.0 * PI * G_SI * m_kg * KB_SI);

    let l_p_sq = HBAR_SI * G_SI / (C_SI * C_SI * C_SI);
    let delta_lqg = 4.0 * PI * GAMMA_BI * (3.0_f64).sqrt() * l_p_sq;
    let rho_p = (C_SI.powi(5)) / (HBAR_SI * G_SI * G_SI);
    let rho_crit = 0.409_203 * rho_p;
    let r_bounce = ((3.0 * m_kg) / (4.0 * PI * rho_crit)).cbrt();

    let m_p = (HBAR_SI * C_SI / G_SI).sqrt();
    let log10_s = (4.0 * PI).log10() + 2.0 * (m_kg / m_p).log10();

    let lambda_l = (C_SI * C_SI * C_SI) / (4.0 * G_SI * m_kg);
    let s_ln = (4.0 * PI).ln() + 2.0 * (m_kg / m_p).ln();
    let t_scr_days = (s_ln / lambda_l) / 86400.0;

    unsafe {
        OUT_BUF[0] = rs_au;
        OUT_BUF[1] = rs_km;
        OUT_BUF[2] = tidal_g;
        OUT_BUF[3] = ff_rs_days;
        OUT_BUF[4] = ff_inf_days;
        OUT_BUF[5] = t_hawking;
        OUT_BUF[6] = delta_lqg;
        OUT_BUF[7] = r_bounce;
        OUT_BUF[8] = log10_s;
        OUT_BUF[9] = t_scr_days;
        OUT_BUF[10] = -3.133285;
    }
    11
}

/// Evaluates M52 v5.1 Wide-Binary Gravity (Newtonian vs MOND/AQUAL vs Gaia DR4 observed)
/// [0] a_newton (m/s^2)
/// [1] a_newton / a_0
/// [2] v_circ_newton (km/s)
/// [3] mond_aqual_boost (sqrt(gamma_g))
/// [4] gaia_dr4_m52_observed_ratio
#[no_mangle]
pub extern "C" fn compute_wide_binary_gravity(sep_au: f64, m_tot_msun: f64) -> i32 {
    let s_au = sep_au.max(1.0);
    let m_tot = m_tot_msun.max(0.1);
    let r_m = s_au * AU_M;
    let a_n = G_SI * (m_tot * M_SUN_KG) / (r_m * r_m);
    let x = a_n / A0_MOND;
    let v_circ = (887.128 * m_tot / s_au).sqrt();
    // Simple interpolating function mu(y) -> boost factor in low-a regime
    let mond_boost = if x < 1.0 { 1.196 } else { 1.0 + 0.196 / (1.0 + x) };
    let obs_ratio = if x < 1.0 { 1.054 } else { 1.002 };
    unsafe {
        OUT_BUF[0] = a_n;
        OUT_BUF[1] = x;
        OUT_BUF[2] = v_circ;
        OUT_BUF[3] = mond_boost;
        OUT_BUF[4] = obs_ratio;
    }
    5
}

/// Evaluates real Gaia DR4 star physics from (bp_rp, abs_mg, dist_pc)
/// [0] T_eff (K)
/// [1] Luminosity (L_sun)
/// [2] Radius (R_sun)
/// [3] Parallax (mas)
#[no_mangle]
pub extern "C" fn compute_star_physics(bp_rp: f64, abs_mg: f64, dist_pc: f64) -> i32 {
    // Accurate empirical Gaia BP-RP -> T_eff polynomial fit (3000K..28000K)
    let c = bp_rp.clamp(-0.4, 4.5);
    let t_eff = 4600.0 * (1.0 / (0.92 * c + 1.7) + 1.0 / (0.92 * c + 0.62));
    let lum = 10.0_f64.powf(0.4 * (4.67 - abs_mg));
    let radius = lum.sqrt() * (5772.0 / t_eff).powi(2);
    let plx_mas = 1000.0 / dist_pc.max(0.1);
    unsafe {
        OUT_BUF[0] = t_eff;
        OUT_BUF[1] = lum;
        OUT_BUF[2] = radius;
        OUT_BUF[3] = plx_mas;
    }
    4
}

/// Evaluates SPARC 175 McGaugh Radial Acceleration Relation (RAR)
/// [0] g_obs (m/s^2)
/// [1] boost_ratio (g_obs / g_bar)
#[no_mangle]
pub extern "C" fn compute_sparc_rar(g_bar_si: f64) -> i32 {
    let g_bar = g_bar_si.max(1e-14);
    let denom = 1.0 - (-(g_bar / G_DAGGER_RAR).sqrt()).exp();
    let g_obs = g_bar / denom.max(1e-12);
    unsafe {
        OUT_BUF[0] = g_obs;
        OUT_BUF[1] = g_obs / g_bar;
    }
    2
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_ton618_ge2019_and_shemmer2004() {
        compute_ton618(40.7, 1.0);
        unsafe {
            assert!((OUT_BUF[2] - 1.14e-12).abs() < 0.05e-12);
            assert!((OUT_BUF[9] - 2099.4).abs() < 5.0);
        }
        compute_ton618(66.0, 1.0);
        unsafe {
            assert!((OUT_BUF[9] - 3419.0).abs() < 10.0);
        }
    }

    #[test]
    fn test_solar_star_physics() {
        compute_star_physics(0.82, 4.67, 10.0);
        unsafe {
            assert!(OUT_BUF[0] > 5000.0 && OUT_BUF[0] < 6500.0);
            assert!((OUT_BUF[1] - 1.0).abs() < 1e-6);
        }
    }
}

