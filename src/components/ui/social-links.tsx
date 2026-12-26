import { Mail, Phone } from "lucide-react";
import { siInstagram, siWhatsapp } from "simple-icons";
import { socials } from "@/data/site";
import { cn } from "@/lib/cn";
import type { SocialLink } from "@/types";

const box = "grid size-11 place-items-center rounded-full";

/** Every channel as a round button. One without an address is marked as pending, never faked. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)}>
      {socials.map(({ id, label, href }) => (
        <li key={id}>
          {href ? (
            <a
              href={href}
              {...(href.startsWith("http") && { target: "_blank", rel: "me noopener noreferrer" })}
              aria-label={label}
              title={label}
              className={cn(
                box,
                "glass transition-[color,background-color,translate] duration-500 hover:bg-ink hover:text-void motion-safe:hover:-translate-y-1",
              )}
            >
              <SocialIcon id={id} />
            </a>
          ) : (
            <span title={`${label} link coming soon`} className={cn(box, "border border-dashed border-line-strong text-muted/60")}>
              <SocialIcon id={id} />
              <span className="sr-only">{label} link coming soon</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function SocialIcon({ id }: Pick<SocialLink, "id">) {
  if (id === "phone") return <Phone className="size-4.5" strokeWidth={1.6} aria-hidden />;
  if (id === "email") return <Mail className="size-4.5" strokeWidth={1.6} aria-hidden />;
  if (id === "linkedin") {
    return (
      <span aria-hidden className="text-lg font-semibold leading-none">
        in
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4.5 fill-current" aria-hidden>
      <path d={(id === "whatsapp" ? siWhatsapp : siInstagram).path} />
    </svg>
  );
}
