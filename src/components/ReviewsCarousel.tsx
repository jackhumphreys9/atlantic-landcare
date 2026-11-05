"use client";

import { useEffect, useRef } from "react";
import { type Testimonial } from "@/site.config";
import { FacebookMark, GoogleMark } from "@/components/SocialLinks";

export function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${i < rating ? "fill-sun-500" : "fill-sand-300"}`}
        >
          <path d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6-4.4-4.1 6-.7Z" />
        </svg>
      ))}
    </div>
  );
}

export function Source({ testimonial }: { testimonial: Testimonial }) {
  const isGoogle = testimonial.source === "google";
  return (
    <div className="flex flex-col gap-2">
      {isGoogle && testimonial.rating && <Stars rating={testimonial.rating} />}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {isGoogle ? (
          <>
            <GoogleMark className="h-4 w-4 shrink-0" />
            <span className="font-medium text-bark-900">{testimonial.name}</span>
            <span aria-hidden className="text-sand-300">
              ·
            </span>
            <span className="text-bark-700">Google review</span>
          </>
        ) : (
          <>
            <FacebookMark className="h-4 w-4 shrink-0" />
            <span className="font-medium text-bark-900">Recommended on Facebook</span>
          </>
        )}
        <span aria-hidden className="text-sand-300">
          ·
        </span>
        <span className="text-bark-700">{testimonial.date}</span>
      </div>
    </div>
  );
}

export function QuoteMark() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 fill-leaf-500/30">
      <path d="M10 11H6.5C6.5 8 8 6.5 10 6V4C6.5 4.5 4 7.5 4 11v9h6zm10 0h-3.5c0-3 1.5-4.5 3.5-5V4c-3.5.5-6 3.5-6 7v9h6z" />
    </svg>
  );
}

function Card({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex w-[300px] shrink-0 flex-col rounded-2xl bg-white p-6 shadow-sm sm:w-[360px] sm:p-8">
      <QuoteMark />
      <blockquote className="mt-4 line-clamp-6 flex-1 text-sm leading-relaxed text-bark-700 sm:text-base">
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-6 border-t border-sand-300 pt-5">
        <Source testimonial={testimonial} />
      </figcaption>
    </figure>
  );
}

/** Pixels per second the strip drifts at while idle — fast enough to actually read as motion. */
const AUTOSCROLL_SPEED = 220;

/**
 * Horizontally scrolling review strip that drifts on its own and pauses the
 * moment a visitor touches, drags, or hovers it — resuming a couple seconds
 * after they let go. It drifts through the list once and stops at the end
 * (no looping back to the start) — a visitor can still freely scroll back
 * and forth by hand at any point, that just stops the automatic part.
 *
 * The drift is driven through the container's own `scrollTo`/`scrollLeft`
 * (not a CSS transform) so it shares one coordinate system with native
 * manual scrolling — a visitor can drag/swipe backward at any time, and once
 * they let go the drift continues forward from wherever they left it instead
 * of overriding them back to its own position.
 */
export function ReviewsCarousel({ items }: { items: Testimonial[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame: number;
    let last: number | null = null;

    const step = (time: number) => {
      if (last === null) last = time;
      const dt = (time - last) / 1000;
      last = time;

      const max = track.scrollWidth - track.clientWidth;
      if (!pausedRef.current && track.scrollLeft < max) {
        const next = Math.min(track.scrollLeft + AUTOSCROLL_SPEED * dt, max);
        track.scrollTo({ left: next, behavior: "auto" });
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, []);

  function pause() {
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    pausedRef.current = true;
  }

  function scheduleResume() {
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, 2500);
  }

  return (
    <div
      ref={trackRef}
      className="no-scrollbar mt-6 flex gap-6 overflow-x-auto pb-2"
      onMouseEnter={pause}
      onMouseLeave={scheduleResume}
      onPointerDown={pause}
      onPointerUp={scheduleResume}
      onTouchStart={pause}
      onTouchEnd={scheduleResume}
    >
      {items.map((testimonial) => (
        <Card key={testimonial.quote} testimonial={testimonial} />
      ))}
    </div>
  );
}
