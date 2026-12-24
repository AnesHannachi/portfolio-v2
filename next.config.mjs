import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Transition animée entre une carte projet et sa page détail
  experimental: {
    viewTransition: true,
  },
  turbopack: {
    root: __dirname,
  },
}

export default nextConfig
