import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, '../public/images');
const outputDir = path.join(__dirname, '../public/images/optimized');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const optimizeImage = async (inputPath, outputPath, format) => {
  try {
    let pipeline = sharp(inputPath);
    
    switch (format) {
      case 'webp':
        pipeline = pipeline.webp({ quality: 85, effort: 6 });
        break;
      case 'avif':
        pipeline = pipeline.avif({ quality: 80, effort: 6 });
        break;
      case 'jpg':
        pipeline = pipeline.jpeg({ quality: 85, progressive: true });
        break;
      case 'png':
        pipeline = pipeline.png({ quality: 85, compressionLevel: 9 });
        break;
    }
    
    await pipeline.toFile(outputPath);
    console.log(`✓ Generated ${format.toUpperCase()}: ${path.basename(outputPath)}`);
  } catch (error) {
    console.error(`✗ Error generating ${format} for ${inputPath}:`, error.message);
  }
};

const processImages = async () => {
  try {
    const files = fs.readdirSync(inputDir);
    const imageFiles = files.filter(file => 
      /\.(jpg|jpeg|png|gif|bmp|tiff)$/i.test(file)
    );
    
    console.log(`Found ${imageFiles.length} images to optimize...`);
    
    for (const file of imageFiles) {
      const inputPath = path.join(inputDir, file);
      const baseName = path.parse(file).name;
      
      // Skip if file is already optimized
      if (file.includes('optimized') || baseName.includes('_opt')) {
        continue;
      }
      
      console.log(`\nProcessing: ${file}`);
      
      // Generate WebP
      const webpPath = path.join(outputDir, `${baseName}.webp`);
      await optimizeImage(inputPath, webpPath, 'webp');
      
      // Generate AVIF
      const avifPath = path.join(outputDir, `${baseName}.avif`);
      await optimizeImage(inputPath, avifPath, 'avif');
      
      // Optimize original format
      const ext = path.extname(file).slice(1).toLowerCase();
      const optimizedPath = path.join(outputDir, `${baseName}_opt.${ext}`);
      await optimizeImage(inputPath, optimizedPath, ext === 'jpeg' ? 'jpg' : ext);
    }
    
    console.log('\n✓ Image optimization completed!');
    
    // Generate sizes for responsive images
    await generateResponsiveImages();
    
  } catch (error) {
    console.error('Error processing images:', error);
  }
};

const generateResponsiveImages = async () => {
  console.log('\nGenerating responsive image sizes...');
  
  const logoFiles = ['Travel_Bee_Logo.png', 'Travel_Bee_Logo_TRANSPARENT.png'];
  const sizes = [32, 64, 128, 256, 512];
  
  for (const logoFile of logoFiles) {
    const inputPath = path.join(inputDir, logoFile);
    if (fs.existsSync(inputPath)) {
      const baseName = path.parse(logoFile).name;
      
      for (const size of sizes) {
        const outputPath = path.join(outputDir, `${baseName}_${size}x${size}.webp`);
        
        try {
          await sharp(inputPath)
            .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
            .webp({ quality: 90 })
            .toFile(outputPath);
          
          console.log(`✓ Generated ${size}x${size}: ${path.basename(outputPath)}`);
        } catch (error) {
          console.error(`✗ Error generating ${size}x${size} for ${logoFile}:`, error.message);
        }
      }
    }
  }
};

// Run the optimization
processImages();
