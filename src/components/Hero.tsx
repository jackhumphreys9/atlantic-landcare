import Image from "next/image";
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
      <Image
        src="/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-bark-900/60" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 py-28 text-center sm:py-36">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-500">
            {site.descriptor} · {site.serviceAreaSummary}
          </p>
          <span aria-hidden className="hidden h-4 w-px bg-white/25 sm:block" />
          <SocialLinks className="flex items-center gap-4" iconClassName="h-6 w-6" />
        </div>
        {/* One line per comma-separated phrase: "Your property," / "our priority". */}
        <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-[3.375rem]">
          {site.tagline.split(/(?<=,)\s+/).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-100 sm:text-xl">
          {site.description}
        </p>

        <div className="mt-6">
          <GoogleRatingBadge />
        </div>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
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
