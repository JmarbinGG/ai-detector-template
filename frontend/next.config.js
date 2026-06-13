/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow images from any ngrok domain
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.ngrok-free.app" },
    ],
  },
};

module.exports = nextConfig;
