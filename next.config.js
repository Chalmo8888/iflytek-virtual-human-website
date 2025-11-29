/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // 图片域名白名单（用于 next/image 优化）
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
      },
    ],
    // 如果不使用 next/image 优化，可以使用 unoptimized
    unoptimized: true,
  },

  // 禁用 x-powered-by header
  poweredByHeader: false,
}

module.exports = nextConfig
