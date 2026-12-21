// Sub-path deployments (GitHub Pages project site → /<repo>/): set
// NEXT_PUBLIC_BASE_PATH at build time; empty on root domains (Hostinger).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export → builds to /out, ready for Hostinger (or any static host) later.
  output: 'export',
  // Directory-style URLs (about/index.html): works on every static host —
  // GitHub Pages, `make preview` (python http.server), Apache/LiteSpeed.
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    // No image optimizer in static export; images are served as-is.
    unoptimized: true,
  },
};

export default nextConfig;
