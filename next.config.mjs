/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Static export goes to dist/; the dev server keeps its own cache in .next/
  // so running `next dev` never wipes a finished build.
  distDir: process.env.NODE_ENV === 'production' ? 'dist' : '.next',
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};
export default nextConfig;
