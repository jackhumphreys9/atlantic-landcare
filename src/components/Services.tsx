import Link from "next/link";
import { services } from "@/site.config";
import { ServiceIcon } from "@/components/service-icons";

export function Services() {
  // The first service is the headline offer (full design-build projects) and
  // gets a wide featured card; everything after it sits in the grid below.
  const [featured, ...rest] = services;

  return (
    <section id="services" className="bg-sand-100 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl font-bold text-bark-900 sm:text-4xl">
          What we do
        </h2>
        <p className="mt-3 max-w-2xl text-bark-700">
          From the first design conversation to the last plant in the ground, one
          team plans and builds your landscape.
        </p>

        <Link
          href={`/services/${featured.slug}`}
          className="group mt-12 grid gap-6 rounded-2xl bg-bark-900 p-8 text-white ring-sun-500 transition-shadow hover:ring-2 sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10"
        >
          <ServiceIcon icon={featured.icon} className="h-12 w-12 text-sun-500" />
          <div>
            <h3 className="font-display text-2xl font-bold group-hover:underline sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-sand-100">
              {featured.description}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sun-500">
            How a project works
            <span aria-hidden>→</span>
          </span>
        </Link>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((service) => (
            <Link
              key={service.title}
              href={`/services/${service.slug}`}
              className="group block"
            >
              <ServiceIcon
                icon={service.icon}
                className="h-9 w-9 text-leaf-600"
              />
              <h3 className="mt-5 font-display text-xl font-semibold text-bark-900 group-hover:underline">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-bark-700">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

        <Link
          href="/services"
          className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-600 hover:underline"
        >
          View all services
          <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
