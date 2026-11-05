import { site, testimonials } from "@/site.config";
import { FacebookMark, GoogleMark } from "@/components/SocialLinks";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-leaf-100 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl font-bold text-bark-900 sm:text-4xl">
          What neighbors say
        </h2>
        <p className="mt-3 max-w-xl text-bark-700">
          Straight from Google and the {site.name} Facebook page.
        </p>

        <ReviewsCarousel items={testimonials} />

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <a
            href={site.social.googleReviews}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-leaf-600 hover:underline"
          >
            <GoogleMark className="h-4 w-4" />
            See all reviews on Google
          </a>
          <a
            href={site.social.facebookReviews}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-leaf-600 hover:underline"
          >
            <FacebookMark className="h-4 w-4" />
            See all reviews on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
