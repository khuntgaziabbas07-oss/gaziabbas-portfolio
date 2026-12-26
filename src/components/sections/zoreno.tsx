import { LineReveal } from "@/components/motion/line-reveal";
import { LogoReveal } from "@/components/motion/logo-reveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Silk } from "@/components/motion/silk";
import { ButtonLink } from "@/components/ui/button-link";
import { zorenoServices } from "@/data/content";
import { zorenoUrl } from "@/data/site";

export function Zoreno() {
  return (
    <section
      id="zoreno"
      className="relative isolate overflow-clip bg-[radial-gradient(80%_60%_at_50%_30%,#2a1c12,#0a0705_70%)]"
    >
      <Silk start={210} className="absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#030303,transparent_16%,transparent_45%,rgb(3_3_3/0.9)_82%,#030303)]"
      />
      <div className="shell section-space">
        <LogoReveal />

        <div className="mt-24 grid gap-x-16 gap-y-8 lg:mt-32 lg:grid-cols-[7fr_5fr] lg:items-end">
          <LineReveal
            lines={["ZORENO — Turning Ideas", "Into Digital Excellence"]}
            className="font-display text-[clamp(1.8rem,0.9rem+3.7vw,4.6rem)]"
          />
          <Reveal>
            <p className="text-lg leading-relaxed text-ink/80">
              ZORENO is my independent software development brand focused on creating modern, scalable and premium
              digital experiences for businesses and individuals.
            </p>
            <ButtonLink href={zorenoUrl ?? "#contact"} className="mt-8">
              Start a Project
            </ButtonLink>
          </Reveal>
        </div>

        <RevealGroup className="mt-20 lg:mt-28">
          {zorenoServices.map(({ id, title, description }) => (
            <RevealItem key={id}>
              <div className="group relative grid items-baseline gap-x-10 gap-y-1 py-7 transition-[padding] duration-1000 ease-out-expo sm:grid-cols-[7fr_5fr] lg:py-8 lg:hover:pl-10">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-ink/30 via-ink/12 to-transparent" />
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-linear-to-r from-gold/22 to-transparent opacity-0 transition-[scale,opacity] duration-1000 ease-out-expo group-hover:scale-x-100 group-hover:opacity-100"
                />
                <h3 className="font-display text-[clamp(1.7rem,1.2rem+1.9vw,3rem)]">{title}</h3>
                <p className="text-lg text-ink/70">{description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
