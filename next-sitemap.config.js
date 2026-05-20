/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://kashmerbazaar.pk',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
  exclude: ['/seller/dashboard', '/auth/login', '/auth/register'],
  additionalPaths: async () => [
    { loc: '/', priority: 1.0, changefreq: 'daily' },
    { loc: '/products', priority: 0.9, changefreq: 'hourly' },
    { loc: '/shops', priority: 0.8, changefreq: 'daily' },
    { loc: '/seller', priority: 0.7, changefreq: 'weekly' },
    // AJK cities
    ...['rawalakot','hajira','abbaspur','khai-gala','bagh','dhirkot','muzaffarabad','garhi-dupatta','hattian-bala','mirpur','dadyal','chakswari','islamgarh','kotli','sehnsa','khuiratta','bhimber','samahni','palandri','forward-kahuta','athmuqam'].map((slug) => ({
      loc: `/${slug}`,
      priority: 0.8,
      changefreq: 'daily',
    })),
  ],
}
