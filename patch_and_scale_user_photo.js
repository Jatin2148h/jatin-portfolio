const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const srcPath = 'C:\\Users\\agraw\\.gemini\\antigravity\\brain\\90d5c05a-4053-4e38-9084-9023c7b3465b\\media__1779944329838.jpg';
const dest16kBrain = 'C:\\Users\\agraw\\.gemini\\antigravity\\brain\\90d5c05a-4053-4e38-9084-9023c7b3465b\\jatin_real_enhanced_16k.png';

async function main() {
  console.log('Loading source image...');
  const image = sharp(srcPath);
  const metadata = await image.metadata();
  console.log('Source dimensions:', metadata.width, 'x', metadata.height);

  // Extract a patch of size 100x101 from left=800, top=470
  // and overlay it on top of the watermark at left=924, top=470
  console.log('Extracting background patch to remove sparkle logo...');
  const patch = await sharp(srcPath)
    .extract({ left: 800, top: 470, width: 100, height: 101 })
    .toBuffer();

  console.log('Compositing patch, upscaling to 16K, and sharpening...');
  await sharp(srcPath)
    .composite([{ input: patch, left: 924, top: 470 }])
    .resize({
      width: 16384,
      height: 9136,
      kernel: sharp.kernel.lanczos3
    })
    .sharpen({
      sigma: 1.0,
      flat: 1.0,
      jagged: 2.0
    })
    .png({ quality: 95 })
    .toFile(dest16kBrain);

  console.log('16K enhanced image successfully saved to brain folder.');

  // Deploy master copies
  const dest16kPhoto = path.join(__dirname, 'public', 'jatin_photo_16k.png');
  const dest16kAvatar = path.join(__dirname, 'public', 'avatar', 'jatin_avatar_16k.png');
  
  fs.copyFileSync(dest16kBrain, dest16kPhoto);
  fs.copyFileSync(dest16kBrain, dest16kAvatar);
  console.log('Deploved 16K master files to public directories.');

  // Deploy optimized versions (2048 x 1142 px)
  const dest2kPhoto = path.join(__dirname, 'public', 'jatin_photo.png');
  const dest2kAvatar = path.join(__dirname, 'public', 'avatar', 'jatin_avatar.png');

  console.log('Creating web-optimized 2K images...');
  await sharp(dest16kBrain, { limitInputPixels: false })
    .resize({
      width: 2048,
      height: 1142,
      kernel: sharp.kernel.lanczos3
    })
    .sharpen()
    .png({ quality: 90, compressionLevel: 8 })
    .toFile(dest2kPhoto);

  fs.copyFileSync(dest2kPhoto, dest2kAvatar);
  console.log('Successfully deployed web-optimized versions to public/avatar/jatin_avatar.png and public/jatin_photo.png.');
}

main().catch(console.error);
