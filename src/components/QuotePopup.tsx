"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/site.config";

const STORAGE_KEY = "quote-popup-dismissed";

/**
 * Quote-request popup with the full contact form, shown on every screen size
 * as soon as the site opens — once per browser session (sessionStorage), so
 * it doesn't reappear on every page navigation after being closed.
 *
 * Starts closed so server and client markup match on hydration, then opens
 * right after mount if sessionStorage says this session hasn't seen it yet —
 * sessionStorage isn't available during SSR, so this can't be decided any
 * earlier than an effect.
 */
export function QuotePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let shouldOpen = true;
    try {
      shouldOpen = !window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      shouldOpen = true;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-mount reveal, see comment above
    if (shouldOpen) setOpen(true);
  }, []);

  // Escape closes it, and the page behind stays put while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Non-critical — the popup just reappears next load.
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-bark-900/60 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-popup-title"
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-bark-700 transition-colors hover:bg-sand-100"
        >
          <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5 fill-current">
            <path d="M4.3 4.3a1 1 0 0 1 1.4 0L10 8.6l4.3-4.3a1 1 0 1 1 1.4 1.4L11.4 10l4.3 4.3a1 1 0 0 1-1.4 1.4L10 11.4l-4.3 4.3a1 1 0 0 1-1.4-1.4L8.6 10 4.3 5.7a1 1 0 0 1 0-1.4Z" />
          </svg>
        </button>

        <Image
          src="/logo.jpg"
          alt={site.name}
          width={120}
          height={48}
          className="h-10 w-auto object-contain"
        />

        <h2
          id="quote-popup-title"
          className="mt-4 font-display text-2xl font-bold text-bark-900"
        >
          Get a free quote
        </h2>
        <p className="mt-2 text-sm text-bark-700">
          Building, renovating, or just ready for a change? Tell us about your
          property and we&rsquo;ll be in touch, or call{" "}
          <a
            href={`tel:${site.phoneHref}`}
            className="font-semibold text-leaf-600 underline"
          >
            {site.phone}
          </a>
          .
        </p>

        <ContactForm className="mt-6" />
      </div>
    </div>
  );
}
