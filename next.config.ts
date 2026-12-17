import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self';",
  },
  // Browser hanya menerapkan HSTS pada respons HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bimbeledumatrix.com",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "node-osn.edusmart-indonesia.com",
        port: "",
        pathname: "/article-images/**",
      },
      {
        protocol: "https",
        hostname: "node-osn.edusmart-indonesia.com",
        port: "",
        pathname: "/articlequill-images/**",
      },
    ],

    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
