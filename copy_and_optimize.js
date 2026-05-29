const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const srcPath = 'C:\\Users\\agraw\\.gemini\\antigravity\\brain\\90d5c05a-4053-4e38-9084-9023c7b3465b\\jatin_enhanced_final_16k.png';

async function main() {
  console.log('Copying 16K master image...');
  const dest16kPhoto = path.join(__dirname, 'public', 'jatin_photo_16k.png');
  const dest16kAvatar = path.join(__dirname, 'public', 'avatar', 'jatin_avatar_16k.png');
  
  fs.copyFileSync(srcPath, dest16kPhoto);
  fs.copyFileSync(srcPath, dest16kAvatar);
  console.log('Saved 16K master files to public directory.');

  console.log('Creating web-optimized 2048x2048 ultra-sharp images...');
  const dest2kPhoto = path.join(__dirname, 'public', 'jatin_photo.png');
  const dest2kAvatar = path.join(__dirname, 'public', 'avatar', 'jatin_avatar.png');

  // Load from master, resize to 2048x2048 with Lanczos3, apply mild sharpen, and save
  await sharp(srcPath, { limitInputPixels: false })
    .resize({
      width: 2048,
      height: 2048,
      kernel: sharp.kernel.lanczos3
    })
    .sharpen()
    .png({ quality: 90, compressionLevel: 8 })
    .toFile(dest2kPhoto);

  fs.copyFileSync(dest2kPhoto, dest2kAvatar);
  
  console.log('Successfully deployed web-optimized 2K images to public/avatar/jatin_avatar.png and public/jatin_photo.png.');
}

main().catch(console.error);
