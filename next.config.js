/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/.well-known/openai-apps-challenge', destination: '/api/openai-apps-challenge' },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'instructionaldesigncentral.com',
          },
        ],
        destination: 'https://www.instructionaldesigncentral.com/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
