import { ArrowUp } from "lucide-react";
import { LightDivider } from "@/components/motion/light-divider";
import { ZorenoLogo } from "@/components/ui/brand-logo";
import { SocialLinks } from "@/components/ui/social-links";
import { projects } from "@/data/projects";
import { contactEmail, contactLocation, contactPhone, mailHref, navigation, phoneHref, site } from "@/data/site";

const columns = [
  { title: "Explore", links: navigation.map(({ id, label }) => ({ href: `#${id}`, label })) },
  { title: "Projects", links: projects.map(({ id, name }) => ({ href: `#project-${id}`, label: name })) },
];

const linkClass =
  "inline-flex min-h-11 items-center py-1.5 leading-snug text-ink/70 transition-[color,translate] duration-500 ease-out-expo hover:text-ink motion-safe:hover:translate-x-1.5";

export function Footer() {
  return (
    <footer className="relative isolate overflow-clip bg-[linear-gradient(180deg,#17100c,#070505_60%,#030303)]">
      <LightDivider />
      <div className="shell grid gap-x-10 gap-y-14 pb-16 pt-20 md:grid-cols-2 xl:grid-cols-12 lg:pb-20 lg:pt-28">
        <div className="xl:col-span-4">
          <div className="w-72 max-w-full rounded-2xl bg-[radial-gradient(90%_130%_at_30%_0%,#fff,#f6f2ea_50%,#ddd4c5)] px-7 py-6 shadow-[0_40px_60px_-30px_#000]">
            <ZorenoLogo displayWidth={232} />
          </div>
          <p className="mt-8 max-w-[20rem] font-serif text-[1.45rem] leading-snug">
            {site.name}, full stack developer, building modern web experiences independently as ZORENO.
          </p>
        </div>

        {columns.map(({ title, links }, index) => (
          <nav key={title} aria-label={title} className={index === 0 ? "xl:col-span-3" : "xl:col-span-2"}>
            <h2 className="text-champagne">{title}</h2>
            <ul className={index === 0 ? "mt-3 grid grid-cols-2 gap-x-6" : "mt-3"}>
              {links.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="xl:col-span-3">
          <h2 className="text-champagne">Contact</h2>
          <address className="mt-3 flex flex-col items-start not-italic">
            <a href={mailHref} className={linkClass}>
              {contactEmail}
            </a>
            <a href={phoneHref} className={linkClass}>
              {contactPhone}
            </a>
            <p className="py-2.5 text-ink/70">{contactLocation}</p>
          </address>
          <SocialLinks className="mt-4" />
        </div>
      </div>

      <div className="shell">
        <div aria-hidden className="h-px bg-linear-to-r from-ink/25 via-ink/10 to-transparent" />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <p className="text-muted">
            Copyright &copy; {new Date().getFullYear()} {site.name}
          </p>
          <a href="#home" className="group flex items-center gap-4">
            Back to Top
            <span className="glass grid size-12 place-items-center overflow-clip rounded-full transition-colors duration-500 group-hover:bg-ink group-hover:text-void">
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
