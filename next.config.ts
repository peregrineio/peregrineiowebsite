import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization settings
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // Experimental performance features
  experimental: {
    // Enable optimized package imports for smaller bundles
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },

  // Compiler options for production optimization
  compiler: {
    // Remove console.log in production
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Enable strict mode for better error detection
  reactStrictMode: true,

  // Enable production source maps for debugging (optional, can disable if not needed)
  productionBrowserSourceMaps: false,

  // Powered by header (disable for cleaner headers)
  poweredByHeader: false,

  // Compression is handled by Vercel, but enabling for local testing
  compress: true,
};

export default nextConfig;
