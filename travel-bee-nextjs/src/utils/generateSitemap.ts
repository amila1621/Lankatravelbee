import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current file's directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define your site URLs
const baseUrl = 'https://lankatravelbee.com'; // Replace with your actual domain
const pages = [
  // Main pages
  '',
  '/about',
  '/destinations',
  '/contact',

  // Tour packages
  '/tour-packages',
  '/tour-packages/economy',
  '/tour-packages/value',
  '/tour-packages/luxury',
  '/tour-packages/special',

  // Special tours
  '/special-tours',
  '/special-tours/wellness',
  '/special-tours/podi-ride',
  '/special-tours/food-tour',

  // Car rentals
  '/car-rentals',

  // Destination pages
  '/destinations/sigiriya',
  '/destinations/ella',
  '/destinations/yala',
  '/destinations/galle',
  '/destinations/kandy',
  '/destinations/arugam-bay',

  // Blog and info pages
  '/blog',
  '/terms-conditions',
  '/privacy-policy',
  '/cookie-policy',

  // Request and booking pages
  '/request-quote',

  // Sitemap
  '/sitemap',
];

// Create sitemap content
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages.map(page => `
  <url>
    <loc>${baseUrl}${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${page === '' ? 'daily' : page.includes('/blog') ? 'weekly' : 'monthly'}</changefreq>
    <priority>${getPriority(page)}</priority>
  </url>
  `).join('')}
</urlset>`;

// Function to determine priority based on page path
function getPriority(page) {
  if (page === '') return '1.0';
  if (page === '/tour-packages' || page === '/car-rentals' || page === '/special-tours') return '0.9';
  if (page.includes('/tour-packages/') || page === '/about' || page === '/contact') return '0.8';
  if (page.includes('/special-tours/') || page === '/blog') return '0.7';
  if (page.includes('/request-quote')) return '0.7';
  if (page.includes('/terms') || page.includes('/privacy') || page === '/sitemap') return '0.3';
  return '0.5'; // Default priority
}

// Determine output path - go up two directories from current file to reach project root
const outputPath = path.resolve(__dirname, '../../public/sitemap.xml');

// Write sitemap to file
fs.writeFileSync(outputPath, sitemap.trim());
console.log(`Sitemap generated at ${outputPath}`);
