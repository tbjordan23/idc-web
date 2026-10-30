/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.instructionaldesigncentral.com",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/api/", "/auth/", "/needs-analysis-app"] },
    ],
  },
  // Exclude API routes, auth pages, Next.js-generated asset routes, and retired pages
  exclude: ["/api/*", "/auth/*", "/icon.png", "/apple-icon.png", "/needs-analysis-app"],
}
