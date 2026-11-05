import Link from "next/link";
import { site } from "@/site.config";

/** Mobile-only sticky bar with Call / Request a Quote — see action plan item #2. */
export function MobileCtaBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex gap-3 border-t border-sand-300/60 bg-sand-50/95 p-3 backdrop-blur lg:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <a
        href={`tel:${site.phoneHref}`}
        className="flex-1 rounded-full border border-bark-900/20 px-4 py-3 text-center text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-100"
      >
        Call {site.phone}
      </a>
      <Link
        href="/#contact"
        className="flex-1 rounded-full bg-leaf-600 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-leaf-500"
      >
        Request a Quote
      </Link>
    </div>
  );
}
