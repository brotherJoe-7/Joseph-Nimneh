/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://joseph-nimneh.vercel.app',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ['/server-sitemap.xml', '/studio', '/studio/*', '/admin', '/api/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/studio', '/admin', '/api'],
      },
    ],
    additionalSitemaps: [
      'https://joseph-nimneh.vercel.app/sitemap.xml',
    ],
  },
};
