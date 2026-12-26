import { LightDivider } from "@/components/motion/light-divider";
import { ServiceGrid } from "@/components/sections/service-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/content";

export function Services() {
  return (
    <section id="services" className="relative">
      <LightDivider from="right" />
      <div className="shell section-space">
        <div className="mb-14 grid items-end gap-x-16 gap-y-6 lg:mb-20 lg:grid-cols-[7fr_5fr]">
          <SectionHeading lines={["What I Can Build", "for Your Business"]} enter="part" />
          <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
            From a first business website to a complete web application, each service covers the whole job, not only
            the visible part of it.
          </p>
        </div>
        <ServiceGrid services={services} />
      </div>
    </section>
  );
}
