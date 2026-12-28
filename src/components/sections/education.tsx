import { BadgeCheck } from "lucide-react";
import { ImageReveal } from "@/components/motion/image-reveal";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { degree, learning } from "@/data/content";
import { campusImage } from "@/data/site";

/** The college at night fills the scene; the degree is set in the dark beside it. */
export function Education() {
  return (
    <section id="education" className="relative isolate overflow-clip">
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:w-[78%]">
        <ImageReveal className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full" drift={6}>
          <Photo
            image={campusImage}
            sizes="(min-width: 1024px) 110vw, (min-width: 640px) 115vw, 160vw"
            className="object-[54%_50%]"
          />
        </ImageReveal>
        {/* The scene sinks into the page on every side. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,#030303,transparent_22%,transparent_62%,#030303)] max-lg:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,#030303,rgb(3_3_3/0.72)_16%,transparent_44%,transparent_80%,rgb(3_3_3/0.6))] max-lg:hidden"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 aspect-[4/3] bg-[linear-gradient(180deg,rgb(3_3_3/0.75),transparent_25%,transparent_60%,#030303)] sm:aspect-[16/9] lg:hidden"
      />

      <div className="shell relative flex flex-col justify-center pb-24 max-lg:-mt-14 lg:min-h-[clamp(46rem,56vw,72rem)] lg:py-32">
        <SectionHeading lines={["Academic", "Foundation"]} className="[text-shadow:0_2px_30px_#030303]" />
        <RevealGroup className="mt-10 max-w-[25rem]">
          <RevealItem>
            <p className="flex items-center gap-2.5 text-champagne">
              <BadgeCheck className="size-5" strokeWidth={1.5} aria-hidden />
              {degree.status}
            </p>
          </RevealItem>
          <RevealItem>
            <h3 className="mt-3 font-display text-[clamp(1.7rem,1.4rem+1vw,2.3rem)]">
              {degree.title} ({degree.abbreviation})
            </h3>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              {degree.institution} ({degree.shortName}), {degree.location}
            </p>
          </RevealItem>
        </RevealGroup>
        <RevealGroup className="mt-12 lg:max-w-[18rem] xl:max-w-[23rem]">
          <RevealItem from="fade">
            <div aria-hidden className="h-px max-w-[25rem] bg-linear-to-r from-gold to-transparent" />
            <h3 className="mt-6 text-champagne">Still learning</h3>
          </RevealItem>
          <ul className="mt-5 grid gap-x-12 gap-y-5 sm:max-lg:grid-cols-2">
            {learning.map(({ id, title, description }) => (
              <li key={id}>
                <RevealItem from="left">
                  <h4 className="font-display text-[1.45rem] leading-tight">{title}</h4>
                  <p className="mt-1.5 leading-relaxed text-ink/70">{description}</p>
                </RevealItem>
              </li>
            ))}
          </ul>
        </RevealGroup>
      </div>
    </section>
  );
}
