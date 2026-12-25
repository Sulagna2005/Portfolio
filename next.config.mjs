/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,

  allowedDevOrigins: process.env.DEV_ORIGIN
    ? [process.env.DEV_ORIGIN]
    : [],
};

export default nextConfig;