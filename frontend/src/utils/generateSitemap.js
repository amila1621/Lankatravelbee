import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current file's directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define your site URLs
const baseUrl = 'https://lankatravelbee.com'; // Replace with your actual domain
const pages = [
  '',
  '/about',
  '/services',
  '/destinations',
  '/packages',
  '/contact',
  // Add all your routes here
];

// Create sitemap content
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages.map(page => `
  <url>
    <loc>${baseUrl}${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
  </url>
  `).join('')}
</urlset>`;

// Determine output path - go up two directories from current file to reach project root
const outputPath = path.resolve(__dirname, '../../public/sitemap.xml');

// Write sitemap to file
fs.writeFileSync(outputPath, sitemap.trim());
console.log(`Sitemap generated at ${outputPath}`);
