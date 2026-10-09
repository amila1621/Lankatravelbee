import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Source SVG file
const sourceIcon = path.resolve(__dirname, '../../public/favicon.svg');

// Target directory for icons
const iconDir = path.resolve(__dirname, '../../public/icons');

// Make sure the directory exists
if (!fs.existsSync(iconDir)) {
  fs.mkdirSync(iconDir, { recursive: true });
}

// Icon sizes to generate
const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Generate PNG icons of all needed sizes
async function generateIcons() {
  try {
    console.log('Generating icons from:', sourceIcon);
    
    // Generate standard icons
    for (const size of iconSizes) {
      await sharp(sourceIcon)
        .resize(size, size)
        .png()
        .toFile(path.join(iconDir, `icon-${size}x${size}.png`));
      
      console.log(`Generated icon-${size}x${size}.png`);
    }
    
    // Generate Apple touch icon (180x180)
    await sharp(sourceIcon)
      .resize(180, 180)
      .png()
      .toFile(path.join(iconDir, 'apple-touch-icon.png'));
    
    console.log('Generated apple-touch-icon.png');
    
    // Generate a maskable icon with padding (512x512)
    // Add 10% padding for maskable icon
    const maskableSize = 512;
    const padding = maskableSize * 0.1;
    
    await sharp(sourceIcon)
      .resize(maskableSize - 2 * padding, maskableSize - 2 * padding)
      .extend({
        top: padding,
        bottom: padding,
        left: padding,
        right: padding,
        background: { r: 255, g: 179, b: 0, alpha: 1 }
      })
      .png()
      .toFile(path.join(iconDir, 'maskable-icon.png'));
    
    console.log('Generated maskable-icon.png');
    
    // Generate favicon.ico (multiple sizes)
    await sharp(sourceIcon)
      .resize(32, 32)
      .toFormat('ico')
      .toFile(path.join(iconDir, '../favicon.ico'));
    
    console.log('Generated favicon.ico');
    
    console.log('All icons generated successfully!');
  } catch (error) {
    console.error('Error generating icons:', error);
  }
}

generateIcons();
