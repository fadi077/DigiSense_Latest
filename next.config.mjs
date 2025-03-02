/** @type {import('next').NextConfig} */
const nextConfig = {
  // Prevent builds from failing due to ESLint issues
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Example: whitelisting remote domain for next/image
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.freepik.com",
      },
    ],
  },
};

module.exports = nextConfig;
