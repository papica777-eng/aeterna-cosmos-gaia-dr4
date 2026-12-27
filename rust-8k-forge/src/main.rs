use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::time::Instant;

const RAW_DIR: &str = r"C:\Users\papic\David-REMONTA\paas-planetarium\textures_raw";
const OUT_DIR: &str = r"c:\Users\papic\Desktop\AETERNA-MILLENNIUM-SINGULARITY\83_AETERNA_COSMOS_GAIA_DR4\public\textures";
const MAX_FILE_BYTES: u64 = 4_850_000; // Strictly < 5 MB hard cap per asset

struct EncodeJob {
    src: &'static str,
    dst: &'static str,
    width: usize,
    height: usize,
    quality: u8,
}

struct NormalJob {
    src: &'static str,
    dst: &'static str,
    src_w: usize,
    src_h: usize,
    strength: f32,
    mask_oceans: bool,
    quality: u8,
}

fn encode_webp_from_raw(src: &Path, dst: &Path, quality: u8) -> Result<u64, String> {
    let mut q = quality;
    loop {
        let status = Command::new("ffmpeg")
            .args([
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-i",
                src.to_str().ok_or("bad src path")?,
                "-c:v",
                "libwebp",
                "-quality",
                &q.to_string(),
                "-compression_level",
                "3",
                "-preset",
                "picture",
                dst.to_str().ok_or("bad dst path")?,
            ])
            .status()
            .map_err(|e| format!("ffmpeg spawn failed: {e}"))?;
        if !status.success() {
            return Err(format!("ffmpeg encode failed for {}", src.display()));
        }
        let sz = fs::metadata(dst).map_err(|e| e.to_string())?.len();
        if sz < MAX_FILE_BYTES || q <= 52 {
            return Ok(sz);
        }
        q = q.saturating_sub(6);
    }
}

fn decode_rgb24(src: &Path, w: usize, h: usize) -> Result<Vec<u8>, String> {
    let out = Command::new("ffmpeg")
        .args([
            "-hide_banner",
            "-loglevel",
            "error",
            "-i",
            src.to_str().ok_or("bad src path")?,
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-",
        ])
        .output()
        .map_err(|e| format!("ffmpeg decode spawn failed: {e}"))?;
    if !out.status.success() {
        return Err(format!(
            "ffmpeg decode failed for {}: {}",
            src.display(),
            String::from_utf8_lossy(&out.stderr)
        ));
    }
    let expected = w * h * 3;
    if out.stdout.len() != expected {
        return Err(format!(
            "unexpected RGB24 size for {}: got {} expected {}",
            src.display(),
            out.stdout.len(),
            expected
        ));
    }
    Ok(out.stdout)
}

fn encode_rgb24_to_webp(rgb: &[u8], w: usize, h: usize, dst: &Path, quality: u8) -> Result<u64, String> {
    let size_arg = format!("{w}x{h}");
    let mut q = quality;
    loop {
        let mut child = Command::new("ffmpeg")
            .args([
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-f",
                "rawvideo",
                "-pix_fmt",
                "rgb24",
                "-s",
                &size_arg,
                "-i",
                "-",
                "-c:v",
                "libwebp",
                "-quality",
                &q.to_string(),
                "-compression_level",
                "3",
                dst.to_str().ok_or("bad dst path")?,
            ])
            .stdin(Stdio::piped())
            .spawn()
            .map_err(|e| format!("ffmpeg raw encode spawn failed: {e}"))?;

        if let Some(mut stdin) = child.stdin.take() {
            stdin
                .write_all(rgb)
                .map_err(|e| format!("stdin write failed: {e}"))?;
        }
        let status = child.wait().map_err(|e| e.to_string())?;
        if !status.success() {
            return Err(format!("ffmpeg raw encode failed for {}", dst.display()));
        }
        let sz = fs::metadata(dst).map_err(|e| e.to_string())?.len();
        if sz < MAX_FILE_BYTES || q <= 52 {
            return Ok(sz);
        }
        q = q.saturating_sub(6);
    }
}

fn build_sobel_normal_map(job: &NormalJob, raw_dir: &Path, out_dir: &Path) -> Result<u64, String> {
    let src_path = raw_dir.join(job.src);
    let dst_path = out_dir.join(job.dst);
    let rgb8k = decode_rgb24(&src_path, job.src_w, job.src_h)?;

    // Deterministic 2x2 anti-aliased downsample: 8192x4096 -> 4096x2048
    let w = job.src_w / 2;
    let h = job.src_h / 2;
    let mut lum = vec![0.0f32; w * h];
    let mut land = vec![1.0f32; w * h];

    for y in 0..h {
        let sy0 = y * 2;
        let sy1 = sy0 + 1;
        for x in 0..w {
            let sx0 = x * 2;
            let sx1 = sx0 + 1;
            let mut r_acc = 0.0f32;
            let mut g_acc = 0.0f32;
            let mut b_acc = 0.0f32;
            let mut ocean_hits = 0u32;

            for &(px, py) in &[(sx0, sy0), (sx1, sy0), (sx0, sy1), (sx1, sy1)] {
                let idx = (py * job.src_w + px) * 3;
                let r = rgb8k[idx] as f32;
                let g = rgb8k[idx + 1] as f32;
                let b = rgb8k[idx + 2] as f32;
                r_acc += r;
                g_acc += g;
                b_acc += b;
                if job.mask_oceans && b > r * 1.15 && r < 120.0 {
                    ocean_hits += 1;
                }
            }

            let r = r_acc * 0.25 / 255.0;
            let g = g_acc * 0.25 / 255.0;
            let b = b_acc * 0.25 / 255.0;
            let l = 0.299 * r + 0.587 * g + 0.114 * b;
            let out_i = y * w + x;
            lum[out_i] = l;

            if job.mask_oceans {
                // Mirror-flat oceans (B > R * 1.15); keep mountains, deserts, snow & continents crisp
                let is_ocean = ocean_hits >= 2 || (b > r * 1.15 && r < 0.48);
                land[out_i] = if is_ocean { 0.0 } else { 1.0 };
            }
        }
    }

    // Smooth coastline mask erosion so ocean-shore boundaries don't produce hard artificial steps
    let mut land_smooth = land.clone();
    if job.mask_oceans {
        for y in 1..(h - 1) {
            for x in 0..w {
                let xm = (x + w - 1) % w;
                let xp = (x + 1) % w;
                let min_v = land[(y - 1) * w + xm]
                    .min(land[(y - 1) * w + x])
                    .min(land[(y - 1) * w + xp])
                    .min(land[y * w + xm])
                    .min(land[y * w + x])
                    .min(land[y * w + xp])
                    .min(land[(y + 1) * w + xm])
                    .min(land[(y + 1) * w + x])
                    .min(land[(y + 1) * w + xp]);
                land_smooth[y * w + x] = min_v;
            }
        }
    }

    // Compute exact 3x3 Sobel tangent-space normal map with seamless equirectangular X wrap
    let mut normal_rgb = vec![0u8; w * h * 3];
    for y in 0..h {
        let ym = y.saturating_sub(1);
        let yp = (y + 1).min(h - 1);
        // Gentle polar attenuation to prevent equirectangular pole pinching
        let v = (y as f32 + 0.5) / h as f32;
        let lat_fade = (v * std::f32::consts::PI).sin().powf(0.35);

        for x in 0..w {
            let xm = (x + w - 1) % w;
            let xp = (x + 1) % w;

            let tl = lum[ym * w + xm];
            let tc = lum[ym * w + x];
            let tr = lum[ym * w + xp];
            let ml = lum[y * w + xm];
            let mr = lum[y * w + xp];
            let bl = lum[yp * w + xm];
            let bc = lum[yp * w + x];
            let br = lum[yp * w + xp];

            let gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
            let gy = (bl + 2.0 * bc + br) - (tl + 2.0 * tc + tr);

            let weight = job.strength * land_smooth[y * w + x] * lat_fade;
            let nx = -gx * weight;
            let ny = -gy * weight;
            let nz = 1.0f32;
            let inv_len = 1.0 / (nx * nx + ny * ny + nz * nz).sqrt();

            let r = ((nx * inv_len * 0.5 + 0.5).clamp(0.0, 1.0) * 255.0).round() as u8;
            let g = ((ny * inv_len * 0.5 + 0.5).clamp(0.0, 1.0) * 255.0).round() as u8;
            let b = ((nz * inv_len * 0.5 + 0.5).clamp(0.0, 1.0) * 255.0).round() as u8;

            let o = (y * w + x) * 3;
            normal_rgb[o] = r;
            normal_rgb[o + 1] = g;
            normal_rgb[o + 2] = b;
        }
    }

    encode_rgb24_to_webp(&normal_rgb, w, h, &dst_path, job.quality)
}

fn probe_dims(path: &Path) -> String {
    let out = Command::new("ffprobe")
        .args([
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height",
            "-of",
            "csv=s=x:p=0",
            path.to_str().unwrap_or_default(),
        ])
        .output();
    match out {
        Ok(o) => String::from_utf8_lossy(&o.stdout).trim().to_string(),
        Err(_) => "?".to_string(),
    }
}

fn main() -> Result<(), String> {
    let t0 = Instant::now();
    let raw_dir = PathBuf::from(RAW_DIR);
    let out_dir = PathBuf::from(OUT_DIR);
    fs::create_dir_all(&out_dir).map_err(|e| e.to_string())?;

    // 1. Encode all true 8K & 4K textures from real NASA/ESA raw assets
    let jobs = [
        EncodeJob { src: "8k_earth_daymap.jpg", dst: "8k_earth_day.webp", width: 8192, height: 4096, quality: 90 },
        EncodeJob { src: "8k_earth_nightmap.jpg", dst: "8k_earth_night.webp", width: 8192, height: 4096, quality: 90 },
        EncodeJob { src: "8k_earth_clouds.jpg", dst: "8k_earth_clouds.webp", width: 8192, height: 4096, quality: 72 },
        EncodeJob { src: "8k_mars.jpg", dst: "8k_mars.webp", width: 8192, height: 4096, quality: 89 },
        EncodeJob { src: "8k_mercury.jpg", dst: "8k_mercury.webp", width: 8192, height: 4096, quality: 62 },
        EncodeJob { src: "8k_moon.jpg", dst: "8k_moon.webp", width: 8192, height: 4096, quality: 64 },
        EncodeJob { src: "8k_stars_milky_way.jpg", dst: "8k_stars_milky_way.webp", width: 8192, height: 4096, quality: 90 },
        EncodeJob { src: "8k_jupiter.jpg", dst: "4k_jupiter.webp", width: 4096, height: 2048, quality: 90 },
        EncodeJob { src: "8k_saturn.jpg", dst: "4k_saturn.webp", width: 4096, height: 2048, quality: 90 },
        EncodeJob { src: "8k_sun.jpg", dst: "4k_sun.webp", width: 4096, height: 2048, quality: 90 },
        EncodeJob { src: "4k_venus_atmosphere.jpg", dst: "4k_venus.webp", width: 4096, height: 2048, quality: 90 },
    ];

    let only_oversized = std::env::args().any(|a| a == "--only-oversized");

    println!("=== AETERNA COSMOS v3.0 — RUST 8K TEXTURE & SOBEL NORMAL FORGE ===");
    for j in &jobs {
        let src = raw_dir.join(j.src);
        let dst = out_dir.join(j.dst);
        if only_oversized && dst.exists() {
            let sz = fs::metadata(&dst).map(|m| m.len()).unwrap_or(0);
            if sz > 0 && sz < MAX_FILE_BYTES {
                continue;
            }
        }
        let sz = encode_webp_from_raw(&src, &dst, j.quality)?;
        let dims = probe_dims(&dst);
        println!("  [OK] {:26} {} -> {:.2} MB (expected {}x{})", j.dst, dims, sz as f64 / 1_048_576.0, j.width, j.height);
    }

    // 2. Copy lossless 8192x500 Saturn ring alpha map
    let ring_src = raw_dir.join("8k_saturn_ring_alpha.png");
    let ring_dst = out_dir.join("8k_saturn_ring_alpha.png");
    let ring_sz = fs::copy(&ring_src, &ring_dst).map_err(|e| e.to_string())?;
    println!(
        "  [OK] {:26} {} -> {:.2} KB (lossless PNG)",
        "8k_saturn_ring_alpha.png",
        probe_dims(&ring_dst),
        ring_sz as f64 / 1024.0
    );

    // 3. Deterministic bare-metal Rust Sobel tangent-space normal maps (4096x2048)
    let normal_jobs = [
        NormalJob { src: "8k_earth_daymap.jpg", dst: "4k_earth_normal.webp", src_w: 8192, src_h: 4096, strength: 3.6, mask_oceans: true, quality: 88 },
        NormalJob { src: "8k_moon.jpg", dst: "4k_moon_normal.webp", src_w: 8192, src_h: 4096, strength: 4.2, mask_oceans: false, quality: 78 },
        NormalJob { src: "8k_mars.jpg", dst: "4k_mars_normal.webp", src_w: 8192, src_h: 4096, strength: 3.8, mask_oceans: false, quality: 88 },
        NormalJob { src: "8k_mercury.jpg", dst: "4k_mercury_normal.webp", src_w: 8192, src_h: 4096, strength: 4.0, mask_oceans: false, quality: 80 },
    ];
    for nj in &normal_jobs {
        let dst = out_dir.join(nj.dst);
        if only_oversized && dst.exists() {
            let sz = fs::metadata(&dst).map(|m| m.len()).unwrap_or(0);
            if sz > 0 && sz < MAX_FILE_BYTES {
                continue;
            }
        }
        let sz = build_sobel_normal_map(nj, &raw_dir, &out_dir)?;
        let dims = probe_dims(&dst);
        println!("  [NORMAL] {:22} {} -> {:.2} MB (Sobel from real 8K)", nj.dst, dims, sz as f64 / 1_048_576.0);
    }

    // 4. Clean legacy unused textures
    let obsolete = [
        "4k_earth_day.webp",
        "4k_earth_night.webp",
        "4k_earth_clouds.webp",
        "4k_mars.webp",
        "4k_mercury.webp",
        "4k_moon.webp",
        "8k_stars_milky_way.jpg",
        "saturn_ring_alpha.png",
        "jwst_carina.webp",
    ];
    for name in &obsolete {
        let p = out_dir.join(name);
        if p.exists() {
            fs::remove_file(&p).map_err(|e| e.to_string())?;
            println!("  [DEL] {name}");
        }
    }

    // 5. Final inventory check
    let mut total_bytes = 0u64;
    let mut max_bytes = 0u64;
    let mut count = 0usize;
    for entry in fs::read_dir(&out_dir).map_err(|e| e.to_string())? {
        let entry = entry.map_err(|e| e.to_string())?;
        let sz = entry.metadata().map_err(|e| e.to_string())?.len();
        total_bytes += sz;
        max_bytes = max_bytes.max(sz);
        count += 1;
    }

    println!(
        "=== FORGE COMPLETE in {:.2}s | {} files | Total {:.2} MB | Max file {:.2} MB ===",
        t0.elapsed().as_secs_f64(),
        count,
        total_bytes as f64 / 1_048_576.0,
        max_bytes as f64 / 1_048_576.0
    );
    Ok(())
}
