const sharp = require('sharp');

const imgPath = 'C:\\Users\\agraw\\.gemini\\antigravity\\brain\\90d5c05a-4053-4e38-9084-9023c7b3465b\\jatin_super_res_1779943360773.png';
const destPath = 'C:\\Users\\agraw\\.gemini\\antigravity\\brain\\90d5c05a-4053-4e38-9084-9023c7b3465b\\jatin_enhanced_final.png';

async function main() {
  const image = sharp(imgPath);
  const metadata = await image.metadata();
  console.log('Original dimensions:', metadata.width, 'x', metadata.height);

  const patchWidth = 150;
  const patchHeight = 100;
  const left = metadata.width - patchWidth;
  const top = metadata.height - patchHeight;

  const rectSvg = Buffer.from(`
    <svg width="${patchWidth}" height="${patchHeight}">
      <rect width="100%" height="100%" fill="#07080a" />
    </svg>
  `);

  console.log('Patching watermark logo and upscaling to 8K...');
  
  await image
    .composite([{ input: rectSvg, top: top, left: left }])
    .resize({
      width: 8192,
      kernel: sharp.kernel.lanczos3
    })
    .png({ quality: 95 })
    .toFile(destPath);

  console.log('Successfully completed! Saved to:', destPath);
}

main().catch(console.error);
