import { NextResponse } from 'next/server';

const BASE_URL = 'https://lankatravelbee.com';

interface TourImage {
  slug: string;
  title: string;
  image?: string;
}

async function fetchTourImages(): Promise<TourImage[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || `${BASE_URL}/api`}/tours`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return [];
    const tours = await res.json();
    return tours.map((t: TourImage) => ({
      slug: t.slug,
      title: t.title,
      image: t.image,
    }));
  } catch {
    return [];
  }
}

async function fetchBlogImages(): Promise<{ slug: string; title: string; feature_image?: string }[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || `${BASE_URL}/api`}/blog`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

function escapeXml(str: string): string {
  const unescaped = str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
  return unescaped
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function imageEntry(pageUrl: string, imgUrl: string, title: string): string {
  return `  <url>
    <loc>${escapeXml(pageUrl)}</loc>
    <image:image>
      <image:loc>${escapeXml(imgUrl)}</image:loc>
      <image:title>${escapeXml(title)}</image:title>
    </image:image>
  </url>`;
}

export async function GET() {
  const [tours, blogs] = await Promise.all([fetchTourImages(), fetchBlogImages()]);

  const staticEntries = [
    imageEntry(
      `${BASE_URL}/`,
      `${BASE_URL}/images/Travel_Bee_Logo.png`,
      'Lanka Travel Bee — Sri Lanka Tour Operator',
    ),
    imageEntry(
      `${BASE_URL}/tour-packages`,
      `${BASE_URL}/images/tour-packages-inner.avif`,
      'Sri Lanka Tour Packages — Lanka Travel Bee',
    ),
    imageEntry(
      `${BASE_URL}/car-rentals`,
      `${BASE_URL}/images/car-inner.webp`,
      'Sri Lanka Car Rental with Driver — Lanka Travel Bee',
    ),
    imageEntry(
      `${BASE_URL}/special-tours`,
      `${BASE_URL}/images/special-tours-inner.avif`,
      'Special Tours Sri Lanka — Lanka Travel Bee',
    ),
    imageEntry(
      `${BASE_URL}/destinations/yala`,
      `${BASE_URL}/images/Yala-National-Park2.jpg`,
      'Yala National Park Sri Lanka — Leopard Safari',
    ),
    imageEntry(
      `${BASE_URL}/destinations/kandy`,
      `${BASE_URL}/images/Srilankan-elephants.avif`,
      'Kandy Sri Lanka — Temple of the Tooth and Elephants',
    ),
    imageEntry(
      `${BASE_URL}/about`,
      `${BASE_URL}/images/about-us.avif`,
      'About Lanka Travel Bee — Local Sri Lanka Tour Operator',
    ),
  ];

  const tourEntries = tours
    .filter((t) => t.image)
    .map((t) =>
      imageEntry(
        `${BASE_URL}/tour/${t.slug}`,
        t.image!.startsWith('http')
          ? t.image!
          : `${BASE_URL}/static/uploads/${t.image}`,
        escapeXml(t.title),
      ),
    );

  const blogEntries = blogs
    .filter((b) => b.feature_image)
    .map((b) =>
      imageEntry(
        `${BASE_URL}/blog/${b.slug}`,
        b.feature_image!.startsWith('http')
          ? b.feature_image!
          : `${BASE_URL}/static/uploads/${b.feature_image}`,
        escapeXml(b.title),
      ),
    );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...staticEntries, ...tourEntries, ...blogEntries].join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
