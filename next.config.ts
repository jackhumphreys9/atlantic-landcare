import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Next's image optimizer needs a Node process with sharp, which a
     * Cloudflare Worker doesn't have — /_next/image just streams the original
     * file back, so leaving it on adds a redirect hop and buys nothing.
     *
     * Instead the images are pre-sized to what the layout actually renders by
     * `npm run prepare:images`. next/image still handles lazy loading and
     * reserves layout space; only resizing and format conversion are dropped.
     *
     * If they ever outgrow this, the upgrade is Cloudflare Image
     * Transformations plus a custom `loader` here — it needs a custom domain
     * and enabling the feature in the Cloudflare dashboard.
     */
    unoptimized: true,
  },

  /**
   * The services list was trimmed from 7 down to 3 (see site.config.ts) —
   * these 5 were already indexed by Google, so send both search engines and
   * anyone with an old link straight to the page that now covers that work,
   * instead of a 404.
   */
  async redirects() {
    const toLandscapeMaintenance = [
      "brush-clearing",
      "storm-debris-cleanup",
      "fall-cleanup",
      "garden-bed-maintenance",
      "power-washing",
    ];
    return toLandscapeMaintenance.map((slug) => ({
      source: `/services/${slug}`,
      destination: "/services/landscape-maintenance",
      permanent: true,
    }));
  },
};

export default nextConfig;
