const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const imagesDir = path.join(__dirname, '..', 'public', 'images');

const filesToCompress = [
  'tech_office_image.png',
  'suit_tech.png',
  'laptop_boy.png',
  'pphz.jpeg'
];

async function compress() {
  for (const file of filesToCompress) {
    const inputPath = path.join(imagesDir, file);
    if (!fs.existsSync(inputPath)) {
      console.log(`Skipping ${file} - not found`);
      continue;
    }

    const stats = fs.statSync(inputPath);
    const originalSize = (stats.size / 1024 / 1024).toFixed(2);
    
    const ext = path.extname(file);
    const baseName = path.basename(file, ext);
    const outputPath = path.join(imagesDir, `${baseName}_optimized.jpeg`);

    try {
      await sharp(inputPath)
        .resize(1920, null, { withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true })
        .toFile(outputPath);

      const newStats = fs.statSync(outputPath);
      const newSize = (newStats.size / 1024).toFixed(0);
      console.log(`✓ ${file} (${originalSize}MB) → ${baseName}_optimized.jpeg (${newSize}KB)`);
      
      // Replace original with optimized
      fs.unlinkSync(inputPath);
      fs.renameSync(outputPath, path.join(imagesDir, `${baseName}.jpeg`));
      console.log(`  Replaced original with optimized version`);
    } catch (err) {
      console.error(`✗ ${file}: ${err.message}`);
    }
  }
}

compress().then(() => console.log('\nDone!')).catch(console.error);
