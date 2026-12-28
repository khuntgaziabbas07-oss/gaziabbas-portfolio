import { LineReveal } from "@/components/motion/line-reveal";
import { Arrive, LightVeil } from "@/components/motion/light-veil";
import { PointerLayer, PointerStage } from "@/components/motion/parallax";
import { Recede } from "@/components/motion/recede";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Silk } from "@/components/motion/silk";
import { Highlights } from "@/components/sections/highlights";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { technologies } from "@/data/content";
import { portrait, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { withIcons } from "@/lib/tech-icons";

/** Where each technology is noted around the portrait, clear of the face. */
const notes: Record<string, { place: string; depth: number; before?: boolean }> = {
  react: { place: "right-[3%] top-[17%] xl:right-[-1%]", depth: 18 },
  nextjs: { place: "left-[1%] top-[38%] md:max-xl:hidden", depth: 12, before: true },
  typescript: { place: "right-[2%] top-[45%] xl:right-[-2%]", depth: 24 },
  nodejs: { place: "left-[-3%] top-[57%] md:max-xl:hidden", depth: 20, before: true },
};
const floating = withIcons(technologies.filter(({ id }) => id in notes));

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative isolate overflow-clip">
      <Backdrop />
      <PointerStage className="shell relative flex flex-col md:grid md:min-h-[min(48rem,100svh)] md:grid-cols-[49fr_51fr] md:grid-rows-[1fr_auto] lg:min-h-[min(80rem,100svh)]">
        <Portrait />

        <Recede distance={-70} className="relative z-10 flex flex-col justify-center pb-12 max-md:-mt-4 max-md:text-center md:col-span-full md:row-start-1 md:max-w-[62%] md:pb-14 md:pt-28 lg:max-w-none">
          <LineReveal
            as="h1"
            delay={0.35}
            className="whitespace-nowrap font-display text-hero [text-shadow:0_4px_40px_rgb(3_3_3/0.6)]"
            lines={[
              "Turning Ideas Into",
              <span key="focus" className="foil foil-glint [text-shadow:none]">
                Exceptional Digital
              </span>,
              "Experiences.",
            ]}
          />
          <RevealGroup>
            <RevealItem>
              <p className="mt-8 max-w-[33rem] leading-relaxed text-ink/80 max-md:mx-auto lg:text-[1.1rem]">
                I&rsquo;m <strong className="font-medium text-ink">{site.name}</strong>, a Full Stack Developer
                focused on engineering modern, scalable and high-performance digital solutions. I combine creative
                thinking, technical expertise and thoughtful execution to transform ideas into meaningful digital
                products.
              </p>
            </RevealItem>
            <RevealItem className="mt-10 flex flex-wrap gap-3 max-md:justify-center">
              <ButtonLink href="#projects" className="max-sm:w-full max-sm:justify-between">Explore My Work</ButtonLink>
              <ButtonLink href="#contact" variant="glass" className="max-sm:w-full max-sm:justify-between">
                Let’s Connect
              </ButtonLink>
            </RevealItem>
          </RevealGroup>
        </Recede>

        <Highlights />
      </PointerStage>
    </section>
  );
}

/** Silk under warm light, falling into darkness on the reading side. */
function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_75%_40%,#24180f,#030303)]">
      <Silk opening className="absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(3_3_3/0.62),rgb(3_3_3/0.2)_55%,transparent_75%)] max-md:bg-[linear-gradient(180deg,transparent_10%,rgb(3_3_3/0.85)_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-void to-transparent" />
    </div>
  );
}

/**
 * The photograph has a dark ground of its own; its edges dissolve into the silk.
 * From tablets up its grid cell is a size container: the figure is measured against
 * the real height of the introduction, so it keeps its proportion at any zoom level.
 */
function Portrait() {
  return (
    <Reveal
      onLoad
      from="fade"
      className="relative mx-auto mt-16 w-full max-w-[23rem] md:col-start-2 md:row-start-1 md:-mb-10 md:-mr-[calc(var(--gutter)/2)] md:ml-0 md:mt-0 md:flex md:w-auto md:max-w-none md:items-end md:justify-end md:[container-type:size] lg:row-end-3 lg:mb-0"
    >
      <figure className="relative w-full md:w-[min(100cqw,68cqh)]">
        <Recede distance={90} scale={1.05}>
          <PointerLayer depth={-9}>
            <div className="mask-intersect [mask-image:linear-gradient(90deg,transparent,#000_20%,#000_82%,transparent),linear-gradient(transparent,#000_14%,#000_64%,transparent_97%)]">
              <div className="relative aspect-[1058/1430] overflow-clip">
                <Photo
                  image={portrait}
                  sizes="(min-width: 2000px) 860px, (min-width: 1280px) 680px, (min-width: 768px) 51vw, 92vw"
                  className="object-top"
                  priority
                />
                <LightVeil />
              </div>
            </div>
          </PointerLayer>
        </Recede>
        <ul aria-label="Core technologies" className="absolute inset-0">
          {floating.map(({ id, name, path }, index) => {
            const { place, depth, before } = notes[id];
            return (
              <li key={id} className={`absolute ${place}`}>
                <PointerLayer depth={depth}>
                  <Arrive delay={2 + index * 0.16}>
                    <span className={cn("flex items-center gap-3 text-ink/75", before && "flex-row-reverse")}>
                      {/* A fine line leads from the note towards the portrait. */}
                      <span
                        aria-hidden
                        className={cn(
                          "hidden h-px w-14 from-champagne/60 to-transparent xl:block",
                          before ? "bg-linear-to-r" : "bg-linear-to-l",
                        )}
                      />
                      <span className="flex items-center gap-2.5 max-xl:grid max-xl:size-11 max-xl:place-items-center max-xl:rounded-full max-xl:bg-void/60 max-xl:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]">
                        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                          <path d={path} />
                        </svg>
                        <span className="text-[0.95rem] max-xl:sr-only">{name}</span>
                      </span>
                    </span>
                  </Arrive>
                </PointerLayer>
              </li>
            );
          })}
        </ul>
        <figcaption className="relative -mt-20 mb-10 text-center font-display text-[2.4rem] md:hidden">
          {site.name}
        </figcaption>
      </figure>
    </Reveal>
  );
}
