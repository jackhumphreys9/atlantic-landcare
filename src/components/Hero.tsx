import { site } from "@/site.config";
import { SocialLinks, GoogleMark } from "@/components/SocialLinks";

function GoogleRatingBadge() {
  return (
    <a
      href={site.social.googleReviews}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
    >
      <GoogleMark className="h-4 w-4 shrink-0" />
      <span className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-sun-500">
            <path d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6-4.4-4.1 6-.7Z" />
          </svg>
        ))}
      </span>
      <span>
        {site.googleRating.score.toFixed(1)} on Google ({site.googleRating.count} reviews)
      </span>
    </a>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bark-900">
      {/*
       * Placeholder backdrop. Drop a wide photo at /public/hero.jpg and swap this
       * div for a <next/image fill> — the overlay and text below already assume a
       * dark background, so nothing else needs to change.
       */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,var(--color-leaf-600),transparent_60%),radial-gradient(ellipse_at_75%_80%,var(--color-bark-700),transparent_55%)]"
      />
      <div aria-hidden className="absolute inset-0 bg-bark-900/40" />

      <div className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-500">
            {site.descriptor} · {site.serviceAreaSummary}
          </p>
          <span aria-hidden className="hidden h-4 w-px bg-white/25 sm:block" />
          <SocialLinks className="flex items-center gap-4" iconClassName="h-6 w-6" />
        </div>
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.1] text-white sm:text-6xl">
          {site.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand-100">
          {site.description}
        </p>

        <div className="mt-6">
          <GoogleRatingBadge />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#contact"
            className="rounded-full bg-leaf-600 px-8 py-4 text-center text-base font-semibold text-white transition-colors hover:bg-leaf-500"
          >
            Request a free quote
          </a>
          <a
            href={`tel:${site.phoneHref}`}
            className="rounded-full border border-white/30 px-8 py-4 text-center text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
