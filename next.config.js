const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/**
 * @param {string} phase
 * @returns {import('next').NextConfig}
 */
function nextConfig(phase) {
  for (const name of ['NEXTAUTH_URL', 'NEXTAUTH_URL_INTERNAL', 'VERCEL_URL']) {
    const value = process.env[name]?.trim();
    if (value) process.env[name] = value;
    else delete process.env[name];
  }

  if (phase === PHASE_DEVELOPMENT_SERVER && !process.env.NEXTAUTH_URL) {
    const port = process.env.PORT?.trim() || '3000';
    process.env.NEXTAUTH_URL = `http://localhost:${port}`;
  }

  return {
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'cdn.sanity.io',
          port: '',
        },
      ],
    },
    ...(process.env.NEXTAUTH_URL ? { env: { NEXTAUTH_URL: process.env.NEXTAUTH_URL } } : {}),
  };
}

module.exports = nextConfig;
