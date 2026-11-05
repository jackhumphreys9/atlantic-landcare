"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/site.config";

const STORAGE_KEY = "mobile-call-popup-dismissed";

/**
 * Mobile-only popup shown once per session (sessionStorage) on first load,
 * prompting a call or a quote request. Matches what James's old site did —
 * see action plan item #2.
 *
 * Starts closed so server and client markup match on hydration, then opens
 * right after mount if sessionStorage says this session hasn't seen it yet —
 * sessionStorage isn't available during SSR, so this can't be decided any
 * earlier than an effect.
 */
export function MobileCallPopup() {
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
      className="fixed inset-0 z-[60] flex items-end justify-center bg-bark-900/60 p-4 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Contact us"
    >
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-bark-700 transition-colors hover:bg-sand-100"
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

        <h2 className="mt-4 font-display text-xl font-bold text-bark-900">
          Let&rsquo;s talk!
        </h2>
        <p className="mt-2 text-sm text-bark-700">
          Thanks for stopping by — call now for a free quote, or we&rsquo;ll get back to
          you quickly.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <a
            href={`tel:${site.phoneHref}`}
            onClick={dismiss}
            className="rounded-full bg-leaf-600 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-leaf-500"
          >
            Call {site.phone}
          </a>
          <Link
            href="/#contact"
            onClick={dismiss}
            className="rounded-full border border-sand-300 px-6 py-3 text-center text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-100"
          >
            Request a free quote
          </Link>
        </div>
      </div>
    </div>
  );
}
