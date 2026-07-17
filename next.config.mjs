/** @type {import('next').NextConfig} */
const nextConfig = {
  // متوافق بالكامل مع Cloudflare Pages: تصدير ثابت
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
