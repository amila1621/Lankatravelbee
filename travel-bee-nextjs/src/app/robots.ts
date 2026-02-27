import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://lankatravelbee.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/tour-packages/',
          '/car-rentals/',
          '/blog/',
          '/contact/',
          '/about/',
          '/special-tours/',
          '/tour/',
          '/special-excursion/',
        ],
        disallow: [
          '/admin/',
          '/private/',
          '/tmp/',
          '/api/',
          '/*?utm_*', // UTM tracking parameters
          '/*?sessionid*', // Session parameters
          '/*?token*', // Authentication tokens
          '/*?debug*', // Debug parameters
          '/feed/',
          '/cgi-bin/',
          '/maintenance',
          '/*.pdf$',
          '/*.js$',
          '/*.css$',
          '/thank-you', // Don't index thank you pages
        ],
        crawlDelay: 1,
      },
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/assets/images/',
        ],
        disallow: [
          '/assets/images/temp/',
          '/admin/',
          '/api/',
        ],
        crawlDelay: 1,
      },
      {
        userAgent: 'Bingbot',
        crawlDelay: 2,
      },
      {
        userAgent: 'Googlebot-Image',
        allow: '/assets/images/',
        disallow: '/assets/images/temp/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}