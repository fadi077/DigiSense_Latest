/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Prevent builds from failing due to ESLint issues
    ignoreDuringBuilds: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.freepik.com",
      },
    ],
  },
};

export default nextConfig;
