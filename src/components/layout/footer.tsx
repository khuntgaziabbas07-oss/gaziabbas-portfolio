import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { LightDivider } from "@/components/motion/light-divider";
import { ZorenoLogo } from "@/components/ui/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { SocialLinks } from "@/components/ui/social-links";
import { contactEmail, contactLocation, contactPhone, mailHref, navigation, phoneHref, site } from "@/data/site";
import { cn } from "@/lib/cn";

const details = [
  { icon: Mail, label: "Email", value: contactEmail, href: mailHref },
  { icon: Phone, label: "Phone", value: contactPhone, href: phoneHref },
  { icon: MapPin, label: "Location", value: contactLocation, href: null },
];

/** One hand for all three parts: the same heading, row height, type and hover wherever they appear. */
const titleClass = "self-center font-display text-[clamp(1.9rem,1.7rem+0.6vw,2.35rem)] !leading-none text-champagne";
const rowClass = "flex min-h-12 items-center font-serif text-[clamp(1.08rem,0.98rem+0.45vw,1.25rem)] leading-tight text-ink/85";
const linkClass = "group transition-colors duration-500 ease-out-expo hover:text-champagne focus-visible:text-champagne";
const labelClass =
  "bg-linear-to-r from-gold to-champagne/30 bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-1 pt-1.5 transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]";
const threadClass =
  "absolute inset-y-0 w-px bg-linear-to-b from-transparent via-gold/30 to-transparent max-xl:hidden";
/** Heading, content and closing action sit on rows shared by the columns, so they line up across the footer. */
const sectionClass = "relative grid content-start gap-y-1.5 md:row-span-3 md:grid-rows-subgrid";

export function Footer() {
  return (
    <footer className="relative isolate overflow-clip bg-[linear-gradient(180deg,#0e0a08,#060505_45%,#030303)]">
      <LightDivider />
      {/* Explore is centred between equal columns. On tablets the brand has a row of its own above the other two. */}
      <div className="shell grid gap-x-(--gap) gap-y-14 pb-[clamp(3.5rem,5vw,5rem)] pt-[clamp(4.5rem,7vw,6.5rem)] [--gap:clamp(2.5rem,6vw,8rem)] md:grid-cols-[minmax(0,1fr)_17.5rem] md:gap-y-1.5 xl:grid-cols-[minmax(17.5rem,1fr)_minmax(0,1.25fr)_minmax(17.5rem,1fr)]">
        <div className="grid content-start gap-y-1.5 md:max-xl:col-span-full md:max-xl:grid-cols-subgrid md:max-xl:pb-12 xl:row-span-3 xl:grid-rows-subgrid">
          {/* The artwork is black and blue, so it needs a light ground. */}
          <a
            href="#home"
            className="block w-52 max-w-full self-center justify-self-start rounded-xl bg-[radial-gradient(90%_130%_at_30%_0%,#fff,#f6f2ea_50%,#ddd4c5)] px-5 py-3.5 transition-shadow duration-700 hover:shadow-[0_18px_60px_-18px_rgb(220_197_151/0.5)]"
          >
            <ZorenoLogo displayWidth={168} />
          </a>
          <p className="max-w-[25rem] text-pretty pt-2.5 font-serif text-[clamp(1.35rem,1.2rem+0.4vw,1.55rem)] leading-[1.4] md:max-xl:col-start-2 md:max-xl:row-span-2 md:max-xl:row-start-1 md:max-xl:pt-0">
            {site.name}, full stack developer, building modern web experiences independently as ZORENO.
          </p>
          <SocialLinks className="mt-4 self-start" />
        </div>

        <nav aria-label="Explore" className={sectionClass}>
          {/* Two threads of light tie the three columns together. */}
          <span aria-hidden className={cn(threadClass, "-left-[calc(var(--gap)/2)]")} />
          <span aria-hidden className={cn(threadClass, "-right-[calc(var(--gap)/2)]")} />
          <h2 className={titleClass}>Explore</h2>
          <ul className="grid grid-cols-[auto_auto_auto] content-start justify-between gap-x-4">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={cn(rowClass, linkClass)}>
                  <span className={labelClass}>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={sectionClass}>
          <h2 className={titleClass}>Contact</h2>
          <address className="not-italic">
            <ul>
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className={cn(rowClass, "gap-3.5")}>
                  <Icon className="size-4.5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden />
                  <span className="sr-only">{label}: </span>
                  {href ? (
                    <a href={href} className={cn(linkClass, "flex min-w-0 [overflow-wrap:anywhere]")}>
                      <span className={labelClass}>{value}</span>
                    </a>
                  ) : (
                    <span>{value}</span>
                  )}
                </li>
              ))}
            </ul>
          </address>
          <ButtonLink href="#contact" variant="glass" size="small" className="mt-4 justify-self-start">
            Let’s Talk
          </ButtonLink>
        </div>
      </div>

      <div className="shell">
        <div aria-hidden className="h-px bg-linear-to-r from-transparent via-gold/45 to-transparent" />
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-7 md:grid-cols-[1fr_auto_1fr]">
          <p className="text-[0.95rem] text-muted max-md:row-start-2">
            Copyright &copy; {new Date().getFullYear()} {site.name}
          </p>
          <p className="font-serif text-lg text-ink/85 max-md:row-start-1">{site.brand}</p>
          <a
            href="#home"
            className="group flex items-center gap-4 justify-self-end text-[0.95rem] text-ink/80 transition-colors duration-500 hover:text-ink max-md:col-start-2 max-md:row-span-2 max-md:row-start-1"
          >
            <span className="max-[22rem]:sr-only">Back to Top</span>
            <span className="glass grid size-12 shrink-0 place-items-center overflow-clip rounded-full text-champagne transition-colors duration-500 group-hover:bg-ink group-hover:text-void">
              <ArrowUp
                className="size-4 transition-transform duration-700 ease-out-expo motion-safe:group-hover:-translate-y-1"
                aria-hidden
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
