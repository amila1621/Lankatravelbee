// Add this to your server-side image processing
const sharp = require('sharp');

const optimizeImage = async (inputPath, outputPath) => {
  await sharp(inputPath)
    .resize(800, 600, { 
      fit: 'cover',
      position: 'center' 
    })
    .webp({ quality: 80 })
    .toFile(outputPath);
};

// Usage: Convert all your tour images to WebP format
// This reduces file size by 25-35% compared to JPEG
