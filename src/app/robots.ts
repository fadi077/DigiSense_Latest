import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/private/', '/api/', '/_next/', '/node_modules/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/admin/', '/private/', '/_next/', '/node_modules/'],
        crawlDelay: 0,
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/admin/', '/private/', '/_next/', '/node_modules/'],
        crawlDelay: 1,
      },
    ],
    sitemap: 'https://www.digisense.tech/sitemap.xml',
  }
}