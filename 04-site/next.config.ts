import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: process.env.SZ_PREVIEW_PATH || "",
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      {
            "source": "/spi-finestre",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/pvc",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/alluminio",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio-legno",
            "destination": "/prodotti/alluminio-legno",
            "permanent": true
      },
      {
            "source": "/scuri-in-pvc",
            "destination": "/prodotti/scuri-pvc",
            "permanent": true
      },
      {
            "source": "/portoncini-blindati",
            "destination": "/prodotti/portoncini-blindati",
            "permanent": true
      },
      {
            "source": "/portoni-per-garage",
            "destination": "/prodotti/portoni-garage",
            "permanent": true
      },
      {
            "source": "/category/novita",
            "destination": "/",
            "permanent": true
      },
      {
            "source": "/category/promozioni",
            "destination": "/",
            "permanent": true
      },
      {
            "source": "/richiesta-preventivo",
            "destination": "/contatti",
            "permanent": true
      },
      {
            "source": "/video",
            "destination": "/realizzazioni",
            "permanent": true
      },
      {
            "source": "/area-riservata",
            "destination": "/contatti",
            "permanent": true
      },
      {
            "source": "/cookies",
            "destination": "/cookie-policy",
            "permanent": true
      },
      {
            "source": "/pvc/finestre",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/porte-balcone",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/portoncini",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/sistemi-scorrevoli",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/tapparelle",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/vetrocamere",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/vetrocamere",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/montaggio-e-garanzia",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/alluminio/facciate-continue",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio/portoncini-in-alluminio",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio/serramenti-in-alluminio",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio-legno/allco-tec-w",
            "destination": "/prodotti/alluminio-legno",
            "permanent": true
      },
      {
            "source": "/alluminio-legno/ks-130-aw",
            "destination": "/prodotti/alluminio-legno",
            "permanent": true
      },
      {
            "source": "/scuri-in-pvc/pvc-s2",
            "destination": "/prodotti/scuri-pvc",
            "permanent": true
      },
      {
            "source": "/scuri-in-pvc/s-3",
            "destination": "/prodotti/scuri-pvc",
            "permanent": true
      },
      {
            "source": "/portoni-per-garage/freebox",
            "destination": "/prodotti/portoni-garage",
            "permanent": true
      },
      {
            "source": "/scuri-in-pvc/s-4",
            "destination": "/prodotti/scuri-pvc",
            "permanent": true
      },
      {
            "source": "/scuri-in-pvc/s-6",
            "destination": "/prodotti/scuri-pvc",
            "permanent": true
      },
      {
            "source": "/scuri-in-pvc/s-8",
            "destination": "/prodotti/scuri-pvc",
            "permanent": true
      },
      {
            "source": "/portoncini-blindati/sentry",
            "destination": "/prodotti/portoncini-blindati",
            "permanent": true
      },
      {
            "source": "/portoncini-blindati/single-double",
            "destination": "/prodotti/portoncini-blindati",
            "permanent": true
      },
      {
            "source": "/portoncini-blindati/porte-tagliafuoco-in-legno",
            "destination": "/prodotti/portoncini-blindati",
            "permanent": true
      },
      {
            "source": "/portoni-per-garage/welcome",
            "destination": "/prodotti/portoni-garage",
            "permanent": true
      },
      {
            "source": "/portoni-per-garage/stave",
            "destination": "/prodotti/portoni-garage",
            "permanent": true
      },
      {
            "source": "/prolux",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/promozioni",
            "destination": "/",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/prolux",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/platinium-plus",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/winergetic-premium",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/winergetic-premium-passive",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/koncept-alu",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/accessori",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/finestre/complementi",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/portoncini/porte-oknoplast",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/portoncini/porte-cosmo",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/portoncini/accessori",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/sistemi-scorrevoli/traslante-scorrevole-psk",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/pvc/sistemi-scorrevoli/alzante-scorrevole-hst",
            "destination": "/prodotti/serramenti-pvc",
            "permanent": true
      },
      {
            "source": "/alluminio/facciate-continue/fx-50",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio/facciate-continue/fx-65",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio/serramenti-in-alluminio/allco-tec-72",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio/serramenti-in-alluminio/ks-130at/:rest(.*)",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio/serramenti-in-alluminio/ks-130at",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/alluminio/serramenti-in-alluminio/triall-co-6590tt",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      },
      {
            "source": "/preventivo",
            "destination": "/contatti",
            "permanent": true
      },
      {
            "source": "/prodotti/finestre-pvc-alluminio",
            "destination": "/prodotti/serramenti-alluminio",
            "permanent": true
      }
];
  },
};

export default nextConfig;
