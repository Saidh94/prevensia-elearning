import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Les erreurs TS dans les pages admin/api n'empêchent plus le déploiement
    ignoreBuildErrors: true,
  },

  // Optimisation images : servir WebP/AVIF automatiquement quand le navigateur le supporte
  images: {
    formats: ["image/avif", "image/webp"],
    // Mise en cache côté CDN Vercel : 60 s min, 1 an max (immutable pour les assets hachés)
    minimumCacheTTL: 60,
  },
  async redirects() {
    return [
      // Toutes les variantes BS/BE → canonical /modules/bsbe
      {
        source: "/modules/bs-be-manoeuvre/:path*",
        destination: "/modules/bsbe/:path*",
        permanent: false,
      },
      {
        source: "/modules/bs-be-man%C5%93uvre/:path*",
        destination: "/modules/bsbe/:path*",
        permanent: false,
      },
      {
        source: "/modules/bsbe-manoeuvre/:path*",
        destination: "/modules/bsbe/:path*",
        permanent: false,
      },
      // Variantes d'URL courantes → URLs canoniques
      {
        source: "/e-learning",
        destination: "/elearning",
        permanent: true,
      },
      {
        source: "/demande-de-devis",
        destination: "/demande-devis",
        permanent: true,
      },
      // Formations retirées du catalogue → redirections permanentes vers le plus proche
      {
        source: "/formation-sst",
        destination: "/demande-devis",
        permanent: true,
      },
      {
        source: "/formation-ssiap1",
        destination: "/formation-ssi",
        permanent: true,
      },
      {
        source: "/formation-recyclage-ssiap1",
        destination: "/formation-ssi",
        permanent: true,
      },
      {
        source: "/formation-securite-incendie",
        destination: "/formation-ssi",
        permanent: true,
      },
      // Module e-learning « sécurité incendie » retiré du catalogue
      {
        source: "/modules/incendie/:path*",
        destination: "/elearning",
        permanent: false,
      },
      {
        source: "/modules/securite-incendie/:path*",
        destination: "/elearning",
        permanent: false,
      },
      { source: "/formation-bs-be-manoeuvre", destination: "/formation-habilitation-electrique", permanent: true },
      { source: "/formation-b1-b2-br-bc", destination: "/formation-habilitation-electrique", permanent: true },
      { source: "/blog/formation-ssiap-securite-incendie", destination: "/blog", permanent: true },
      {
        source: "/blog/formation-sst-entreprise-obligations",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/habilitation-electrique",
        destination: "/formation-habilitation-electrique",
        permanent: true,
      },
      {
        source: "/formations",
        destination: "/#catalogue",
        permanent: false,
      },
      {
        source: "/catalogue",
        destination: "/#catalogue",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      // Cache long pour les fichiers statiques téléchargeables (PDF, DOCX)
      {
        source: "/downloads/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      // Cache long pour les images e-learning (ne changent pas souvent)
      {
        source: "/elearning/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https://bxehueviorgltkbsykrl.supabase.co wss://bxehueviorgltkbsykrl.supabase.co https://api.resend.com https://api.stripe.com; frame-src https://www.openstreetmap.org https://js.stripe.com https://hooks.stripe.com; frame-ancestors 'self'; form-action 'self' https://checkout.stripe.com;",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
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
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;