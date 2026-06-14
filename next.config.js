/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  transpilePackages: ["three"],
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
