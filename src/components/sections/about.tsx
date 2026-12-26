import { CountUp } from "@/components/motion/count-up";
import { ImageReveal } from "@/components/motion/image-reveal";
import { LightDivider } from "@/components/motion/light-divider";
import { Parallax } from "@/components/motion/parallax";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ScrollWords } from "@/components/motion/scroll-words";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, strengths, technologies } from "@/data/content";
import { projects } from "@/data/projects";
import { portrait } from "@/data/site";

/** Counted from this site's own content, so the figures are always true. */
const figures = [
  { value: projects.length, label: "Featured projects" },
  { value: services.length, label: "Areas of service" },
  { value: technologies.length, label: "Technologies used or studied" },
];

/** Face, ears and neck in the photograph's own pixels, with a slightly soft edge. */
const skinMask = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1058" height="1486" viewBox="0 0 1058 1486"><filter id="s"><feGaussianBlur stdDeviation="4"/></filter><path filter="url(#s)" d="M360 372 L362 310 L376 268 L430 250 L500 238 L522 246 L570 230 L630 228 L672 240 L676 290 L700 325 L712 376 L752 380 L766 400 L765 450 L752 505 L738 520 L724 522 L722 612 L700 690 L620 782 L568 822 L562 858 L522 896 L484 838 L462 780 L453 700 L452 655 L420 620 L392 575 L380 535 L374 490 L352 470 L344 420 Z"/></svg>',
)}")`;

export function About() {
  return (
    <section id="about" className="relative isolate overflow-clip bg-[radial-gradient(60%_45%_at_12%_30%,#1a120d,transparent)]">
      <LightDivider from="left" />
      <div className="shell section-space">
        <div className="grid gap-y-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            {/* A lit panel set behind the photograph. */}
            <Parallax distance={36} className="absolute -left-6 top-[12%] -z-10 h-full w-[88%] max-lg:hidden">
              <div className="h-[34rem] rounded-[2rem] bg-[linear-gradient(200deg,#5b4128,#1c130d_45%,transparent)]" />
            </Parallax>
            <ImageReveal
              className="group aspect-[4/5] rounded-[2rem] shadow-[0_60px_90px_-40px_#000] max-md:-mx-1 lg:aspect-[3/4]"
              drift={5}
            >
              <Photo
                image={portrait}
                sizes="(min-width: 1376px) 520px, (min-width: 1024px) 40vw, 92vw"
                className="object-[50%_12%] grayscale transition-[filter] duration-1000 group-hover:grayscale-0"
              />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(20deg,rgb(3_3_3/0.75),transparent_45%,rgb(185_154_98/0.16))]" />
              {/* The face again, above the monochrome and the gold light, so its skin tone stays natural. */}
              <div aria-hidden className="absolute inset-0">
                <Photo
                  image={{ ...portrait, alt: "" }}
                  sizes="(min-width: 1376px) 520px, (min-width: 1024px) 40vw, 92vw"
                  className="object-[50%_12%] mask-cover mask-no-repeat mask-position-[50%_12%] [mask-image:var(--skin)]"
                  style={{ "--skin": skinMask }}
                />
              </div>
            </ImageReveal>
          </div>

          <div className="relative z-10 max-lg:-mt-24 lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:pt-20">
            <SectionHeading lines={["More Than Just Code.", "I Build Digital Solutions."]} className="[text-shadow:0_2px_30px_#030303]" />
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:pl-4">
            <RevealGroup className="space-y-5 text-lg leading-relaxed text-ink/75">
              <RevealItem>
                <p>
                  I&rsquo;m passionate about development, and I enjoy turning complex requirements into clean,
                  functional and meaningful digital products.
                </p>
              </RevealItem>
              <RevealItem>
                <p>
                  My approach combines frontend craftsmanship, backend understanding and thoughtful architecture, so
                  the applications I build can scale as the needs behind them grow.
                </p>
              </RevealItem>
            </RevealGroup>
            <RevealGroup className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
              {figures.map(({ value, label }) => (
                <RevealItem key={label}>
                  <p className="font-serif text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none text-champagne">
                    <CountUp value={value} />
                  </p>
                  <p className="mt-3 text-[0.92rem] leading-snug text-muted">{label}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>

        <ScrollWords
          className="mx-auto mt-28 max-w-[68rem] text-center font-serif text-[clamp(1.7rem,1rem+3vw,3.6rem)] leading-[1.22] tracking-[-0.015em] lg:mt-44"
          text="I believe great software is not only about writing code. It is about understanding people, solving problems and creating experiences that make a difference."
        />

        <RevealGroup className="mt-24 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-36 lg:grid-cols-4">
          {strengths.map(({ title, detail }) => (
            <RevealItem key={title} className="group">
              <div aria-hidden className="h-px bg-linear-to-r from-ink/35 to-transparent">
                <div className="h-px origin-left scale-x-0 bg-linear-to-r from-champagne to-transparent transition-transform duration-1000 ease-out-expo group-hover:scale-x-100" />
              </div>
              <h3 className="mt-6 font-serif text-2xl">{title}</h3>
              <Reveal>
                <p className="mt-2.5 leading-relaxed text-muted">{detail}</p>
              </Reveal>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
