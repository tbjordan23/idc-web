/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.instructionaldesigncentral.com",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      // /api/og serves the branded share images used as og:image on most pages.
      // It stays crawlable so Google and LinkedIn can fetch them; the rest of /api/ stays blocked.
      {
        userAgent: "*",
        allow: ["/", "/api/og"],
        disallow: ["/api/", "/auth/", "/needs-analysis-app"],
      },
    ],
  },
  // Exclude API routes, auth pages, Next.js-generated asset routes, and retired pages
  exclude: ["/api/*", "/auth/*", "/icon.png", "/apple-icon.png", "/needs-analysis-app"],
}
