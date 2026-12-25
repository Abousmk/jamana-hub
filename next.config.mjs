import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  // Temporary on purpose: the guide may come back once its PDF is ready.
  async redirects() {
    return [
      { source: "/guide", destination: "/media", permanent: false },
      { source: "/en/guide", destination: "/en/media", permanent: false },
    ];
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
