import { Mail, MapPin, Phone } from "lucide-react";
import { AmbientLight } from "@/components/motion/ambient-light";
import { LightDivider } from "@/components/motion/light-divider";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialLinks } from "@/components/ui/social-links";
import { contactEmail, contactLocation, contactPhone, mailHref, phoneHref } from "@/data/site";

const details = [
  { icon: Mail, label: "Email", value: contactEmail, href: mailHref },
  { icon: Phone, label: "Phone", value: contactPhone, href: phoneHref },
  { icon: MapPin, label: "Location", value: contactLocation, href: null },
];

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-clip bg-[radial-gradient(90%_60%_at_50%_100%,#24180f,transparent)]">
      <LightDivider />
      <AmbientLight className="-bottom-60 -left-40 size-[68rem]" />
      <div className="shell section-space grid gap-x-20 gap-y-14 max-lg:grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center">
        <div>
          <SectionHeading lines={["Let’s Work", "Together"]}>
            <p>
              Whether you have a business idea, need a professional website or want to build a custom digital
              solution, let&rsquo;s discuss how we can bring your vision to life.
            </p>
          </SectionHeading>
          <RevealGroup className="mt-10">
            {details.map(({ icon: Icon, label, value, href }) => (
              <RevealItem key={label} className="group flex items-center gap-5 py-3.5">
                <span className="glass grid size-13 shrink-0 place-items-center rounded-full text-champagne transition-colors duration-500 group-hover:bg-ink group-hover:text-void">
                  <Icon className="size-5" strokeWidth={1.4} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="inline-block py-1 text-[clamp(0.94rem,4.6vw,1.125rem)] [overflow-wrap:anywhere] underline decoration-transparent underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="py-1 text-lg">{value}</p>
                  )}
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-6">
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal from="right">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
