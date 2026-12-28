import { Reveal } from "@/components/motion/reveal";

const credits = [
  { label: "Currently", title: "Infigrity IT Services", detail: "Full Stack Developer" },
  { label: "Independently", title: "ZORENO", detail: "Founder and developer" },
  { label: "Graduate of", title: "SSCCM, Bhavnagar", detail: "Bachelor of Computer Applications" },
  { label: "Freelance", title: "Available", detail: "Open to new projects" },
];

/** The opening credits, along the foot of the first screen. */
export function Highlights() {
  return (
    <Reveal onLoad className="relative z-10 md:col-span-full md:row-start-2">
      <div aria-hidden className="h-px bg-linear-to-r from-champagne/60 via-ink/15 to-transparent" />
      <dl className="grid grid-cols-2 gap-x-6 gap-y-7 py-7 md:grid-cols-4">
        {credits.map(({ label, title, detail }) => (
          <div key={label}>
            <dt className="flex items-center gap-2.5 text-sm text-muted">
              {label === "Freelance" && (
                <span aria-hidden className="relative size-1.5">
                  <span className="absolute inset-0 rounded-full bg-champagne motion-safe:animate-pulse-ring" />
                  <span className="absolute inset-0 rounded-full bg-champagne" />
                </span>
              )}
              {label}
            </dt>
            <dd className="mt-1.5">
              <span className="block font-serif text-[1.3rem] leading-tight">{title}</span>
              <span className="mt-1 block text-[0.92rem] text-ink/70">{detail}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
