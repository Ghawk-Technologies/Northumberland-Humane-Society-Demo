/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    // next/image optimization API isn't available on static export;
    // Unsplash already serves resized/optimized images via URL params.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
