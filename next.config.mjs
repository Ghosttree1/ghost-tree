/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local images live in /public/images. If you later host product or winner
    // photos on an external service (e.g. a CMS or CDN), add its hostname here.
    remotePatterns: [
      // Example:
      // { protocol: "https", hostname: "images.yourcdn.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
