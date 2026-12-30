import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // games.capybaralabs.tech is the Capybara Game Labs landing (app/games). The
  // subdomain's root shows /games; any other path on it falls through to the
  // normal routes (e.g. /lumen-rise/privacidad).
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "host", value: "games.capybaralabs.tech" }], destination: "/games" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // The home page is now the services page, so the old /services URL lands there.
  async redirects() {
    return [
      { source: "/services", destination: "/#services", permanent: false },
      // These products had a summary page here; now their own site is the only one.
      { source: "/acquis", destination: "https://acquislaw.com", permanent: true },
      { source: "/tribu", destination: "https://tribu.pet", permanent: true },
      { source: "/reagentlab", destination: "https://reagentlab.capybaralabs.tech", permanent: true },
      // Coupley's landing here is now the app's own front page. Temporary, because
      // the app may move to its own domain.
      { source: "/coupley", destination: "https://coupley.vercel.app", permanent: false },
      {
        source: "/:path*",
        has: [{ type: "host", value: "coupley.capybaralabs.tech" }],
        destination: "https://coupley.vercel.app/:path*",
        permanent: false,
      },
      // Paused products: their pages are in the git history, for if they come back.
      { source: "/pixel", destination: "/products", permanent: false },
      { source: "/capy", destination: "/products", permanent: false },
      // hive.capybaralabs.tech was the hosted Hive node, switched off in Dec 2026.
      // Every path on that host now lands on the Hive page here.
      {
        source: "/:path*",
        has: [{ type: "host", value: "hive.capybaralabs.tech" }],
        destination: "https://www.capybaralabs.tech/hive",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
