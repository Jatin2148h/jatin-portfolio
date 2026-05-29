const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const srcPath = 'C:\\Users\\agraw\\.gemini\\antigravity\\brain\\90d5c05a-4053-4e38-9084-9023c7b3465b\\media__1779944706944.png';
const destClean = 'C:\\Users\\agraw\\.gemini\\antigravity\\brain\\90d5c05a-4053-4e38-9084-9023c7b3465b\\jatin_final_clean.png';

async function main() {
  console.log('Loading source image...');
  const image = sharp(srcPath);
  const metadata = await image.metadata();
  console.log('Source dimensions:', metadata.width, 'x', metadata.height);

  // ─────────────────────────────────────────────────────────────
  // STEP 1: Pixel-accurate watermark removal using inpainting.
  // The sparkle logo sits at approx x=901..1023, y=436..570.
  // We load the raw buffer, detect any pixel significantly
  // brighter than its local neighbourhood in that zone,
  // and replace it with an average of the surrounding dark pixels.
  // ─────────────────────────────────────────────────────────────
  console.log('Performing pixel-level inpainting of sparkle watermark...');
  const { data, info } = await sharp(srcPath)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const C = info.channels;

  const getPixel = (x, y) => {
    if (x < 0 || x >= W || y < 0 || y >= H) return null;
    const idx = (y * W + x) * C;
    return { r: data[idx], g: data[idx + 1], b: data[idx + 2] };
  };

  const setPixel = (x, y, r, g, b) => {
    const idx = (y * W + x) * C;
    data[idx]     = Math.max(0, Math.min(255, r));
    data[idx + 1] = Math.max(0, Math.min(255, g));
    data[idx + 2] = Math.max(0, Math.min(255, b));
  };

  // Search zone — slightly wider than detected bounds
  const zoneX1 = 890, zoneX2 = W - 1;
  const zoneY1 = 430, zoneY2 = H - 1;

  // Two-pass inpaint: detect bright sparkle pixels, replace with
  // median of 8-neighbour dark pixels (radius 8 sample window)
  let fixed = 0;
  const RADIUS = 8;

  for (let y = zoneY1; y <= zoneY2; y++) {
    for (let x = zoneX1; x <= zoneX2; x++) {
      const p = getPixel(x, y);
      if (!p) continue;
      const avg = (p.r + p.g + p.b) / 3;

      // The sparkle pixels are significantly brighter than the surrounding dark area
      // Background is ~8,10,15 average. Sparkle peaks are >>60
      if (avg > 55) {
        // Collect surrounding non-sparkle pixels for inpainting
        let rs = [], gs = [], bs = [];
        for (let dy = -RADIUS; dy <= RADIUS; dy++) {
          for (let dx = -RADIUS; dx <= RADIUS; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = x + dx, ny = y + dy;
            const np = getPixel(nx, ny);
            if (!np) continue;
            const navg = (np.r + np.g + np.b) / 3;
            if (navg <= 40) { // only sample from dark background pixels
              rs.push(np.r); gs.push(np.g); bs.push(np.b);
            }
          }
        }
        if (rs.length > 0) {
          const mr = Math.round(rs.reduce((a, b) => a + b, 0) / rs.length);
          const mg = Math.round(gs.reduce((a, b) => a + b, 0) / gs.length);
          const mb = Math.round(bs.reduce((a, b) => a + b, 0) / bs.length);
          setPixel(x, y, mr, mg, mb);
          fixed++;
        } else {
          // Fallback: use local average from wider area
          setPixel(x, y, 8, 10, 14);
          fixed++;
        }
      }
    }
  }

  console.log('Inpainted', fixed, 'sparkle pixels cleanly.');

  // ─────────────────────────────────────────────────────────────
  // STEP 2: Save the clean base image first
  // ─────────────────────────────────────────────────────────────
  await sharp(data, {
    raw: { width: W, height: H, channels: C }
  })
    .png({ quality: 95 })
    .toFile(destClean);

  console.log('Clean base image saved:', destClean);

  // ─────────────────────────────────────────────────────────────
  // STEP 3: Generate optimized web versions for Next.js portfolio
  // 2K retina version for web (fast load + Retina sharp)
  // ─────────────────────────────────────────────────────────────
  const dest2kAvatar = path.join('C:\\Users\\agraw\\Downloads\\MyPortfolio-main\\MyPortfolio-main', 'public', 'avatar', 'jatin_avatar.png');
  const dest2kPhoto  = path.join('C:\\Users\\agraw\\Downloads\\MyPortfolio-main\\MyPortfolio-main', 'public', 'jatin_photo.png');

  console.log('Creating sharp 2K optimized version...');
  await sharp(data, {
    raw: { width: W, height: H, channels: C }
  })
    .resize({ width: 2048, kernel: sharp.kernel.lanczos3 })
    .sharpen({ sigma: 0.8, flat: 1.0, jagged: 2.0 })
    .png({ quality: 95, compressionLevel: 7 })
    .toFile(dest2kAvatar);

  fs.copyFileSync(dest2kAvatar, dest2kPhoto);

  console.log('Deployed to:');
  console.log(' -', dest2kAvatar);
  console.log(' -', dest2kPhoto);
  console.log('Done! Watermark cleanly removed and image deployed everywhere.');
}

main().catch(console.error);
