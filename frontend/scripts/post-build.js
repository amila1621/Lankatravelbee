import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '../dist');

// Function to ensure PWA files are correctly copied to the dist directory
function setupPWA() {
  console.log('Setting up PWA assets...');
  
  // Ensure service worker is in the root of the dist folder
  const publicServiceWorker = path.join(__dirname, '../public/service-worker.js');
  const distServiceWorker = path.join(distDir, 'service-worker.js');
  
  if (fs.existsSync(publicServiceWorker)) {
    fs.copyFileSync(publicServiceWorker, distServiceWorker);
    console.log('✓ Service worker copied');
  } else {
    console.warn('⚠ Service worker not found in public directory');
  }
  
  // Make sure manifest.json exists in dist
  const publicManifest = path.join(__dirname, '../public/manifest.json');
  const distManifest = path.join(distDir, 'manifest.json');
  
  if (fs.existsSync(publicManifest)) {
    fs.copyFileSync(publicManifest, distManifest);
    console.log('✓ Manifest.json copied');
  } else {
    console.warn('⚠ Manifest.json not found in public directory');
  }
  
  // Ensure icons directory exists in dist
  const publicIconsDir = path.join(__dirname, '../public/icons');
  const distIconsDir = path.join(distDir, 'icons');
  
  if (fs.existsSync(publicIconsDir)) {
    if (!fs.existsSync(distIconsDir)) {
      fs.mkdirSync(distIconsDir, { recursive: true });
    }
    
    // Copy all icons
    const iconFiles = fs.readdirSync(publicIconsDir);
    iconFiles.forEach(file => {
      const srcPath = path.join(publicIconsDir, file);
      const destPath = path.join(distIconsDir, file);
      
      if (fs.statSync(srcPath).isFile()) {
        fs.copyFileSync(srcPath, destPath);
      }
    });
    console.log(`✓ ${iconFiles.length} icons copied`);
  } else {
    console.warn('⚠ Icons directory not found in public directory');
  }
  
  console.log('PWA setup completed! 🚀');
}

// Run the setup
setupPWA();
