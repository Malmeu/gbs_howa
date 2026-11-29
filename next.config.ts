import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(__dirname),
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://fonts.googleapis.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: https: blob:",
              "connect-src 'self' https://api.hubapi.com https://fonts.googleapis.com https://fonts.gstatic.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/simulateurs",
        destination: "/devis",
        permanent: true,
      },
      {
        source: "/simulateurs/:path*",
        destination: "/devis",
        permanent: true,
      },
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/assurances.php",
        destination: "/nos-assurances",
        permanent: true,
      },
      {
        source: "/nos-assurances/mutuelle-sante",
        destination: "/nos-assurances/mutuelle-sante-tns",
        permanent: true,
      },
      {
        source: "/nos-assurances/prevoyance",
        destination: "/nos-assurances/prevoyance-tns",
        permanent: true,
      },
      {
        source: "/nos-assurances/assurance-emprunteur",
        destination: "/nos-assurances",
        permanent: true,
      },
      {
        source: "/nos-assurances/assurance-internationale",
        destination: "/nos-assurances",
        permanent: true,
      },
      {
        source: "/prevoyance.php",
        destination: "/nos-assurances/prevoyance-tns",
        permanent: true,
      },
      {
        source: "/devis.php",
        destination: "/devis",
        permanent: true,
      },
      {
        source: "/faq.php",
        destination: "/guides-et-faq",
        permanent: true,
      },
      {
        source: "/mentions-legales.php",
        destination: "/mentions-legales",
        permanent: true,
      },
      {
        source: "/politique-confidentialite.php",
        destination: "/politique-confidentialite",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
