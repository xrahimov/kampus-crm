import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  // exceljs is CommonJS with Node-only dependencies; keep it out of the server bundle.
  serverExternalPackages: ["exceljs"],
  // The two files Apple and Google read to learn which addresses the phone app opens (A-281).
  async rewrites() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        destination: "/api/v1/public/app-links/apple",
      },
      { source: "/.well-known/assetlinks.json", destination: "/api/v1/public/app-links/android" },
    ];
  },
};

export default withNextIntl(nextConfig);
