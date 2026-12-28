"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Dialog } from "@/components/ui/dialog";
import { SocialLinks } from "@/components/ui/social-links";
import { contactEmail, mailHref, navigation, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";
import { useActiveSection } from "@/lib/use-active-section";

const trackedIds = navigation.map(({ id }) => id);
const glide = { type: "spring", stiffness: 300, damping: 34 } as const;

/** Three pieces resting on the page, in line with its content; once it moves they gather into one bar of glass. */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(trackedIds);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 40));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-(--gutter) pt-2.5 sm:pt-4">
      <motion.div
        data-reveal
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease: easeOut, delay: 0.3 }}
        className={cn(
          "pointer-events-auto relative flex h-16 items-center justify-between gap-4 transition-[padding] duration-1000 ease-out-expo",
          scrolled && "pl-4 pr-2.5 sm:pl-6",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "glass backdrop-blur-lg absolute inset-0 -z-10 overflow-clip rounded-full transition-opacity duration-700",
            !scrolled && "opacity-0",
          )}
        >
          <span className="absolute inset-0 bg-void/72" />
          {/* How far down the page the reader is, as light along the lower edge. */}
          <motion.span
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-x-8 bottom-0 h-px origin-left bg-linear-to-r from-transparent to-champagne"
          />
        </span>

        <a href="#home" className="shrink-0 py-1">
          <span className="block font-serif text-[1.45rem] leading-none tracking-[-0.01em]">{site.name}</span>
          <span className="mt-1.5 block text-xs leading-none text-muted">{site.tagline}</span>
        </a>

        <DesktopNav active={active} />

        <div className="flex items-center gap-1">
          <ButtonLink href="#contact" size="small" className="max-sm:hidden">
            Let’s Talk
          </ButtonLink>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className={cn(
              "group grid size-12 place-items-center rounded-full transition-[margin] duration-1000 ease-out-expo xl:hidden",
              // At rest the lines themselves, not the space around them, end where the content does.
              !scrolled && "-mr-3",
            )}
          >
            <span aria-hidden className="flex w-6 flex-col items-end gap-[7px]">
              <span className="h-px w-full bg-ink" />
              <span className="h-px w-3/5 bg-champagne transition-[width] duration-500 ease-out-expo group-hover:w-full" />
            </span>
          </button>
        </div>
      </motion.div>

      <MobileMenu open={menuOpen} active={active} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

function DesktopNav({ active }: { active: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const lit = hovered ?? active;
  return (
    <nav aria-label="Main" className="hidden xl:block" onPointerLeave={() => setHovered(null)}>
      <ul className="flex">
        {navigation.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onPointerEnter={() => setHovered(id)}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "relative flex h-10 items-center rounded-full px-3 text-[0.92rem] transition-colors duration-300",
                lit === id ? "text-ink" : "text-ink/65",
              )}
            >
              {lit === id && (
                <motion.span
                  layoutId="nav-light"
                  transition={glide}
                  className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(70%_90%_at_50%_120%,rgb(220_197_151/0.38),rgb(255_255_255/0.07)_70%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]"
                />
              )}
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-active"
                  transition={glide}
                  className="absolute inset-x-4 bottom-0 h-px bg-linear-to-r from-transparent via-champagne to-transparent"
                />
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

interface MobileMenuProps {
  open: boolean;
  active: string;
  onClose: () => void;
}

function MobileMenu({ open, active, onClose }: MobileMenuProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      label="Menu"
      className="pointer-events-auto m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-[radial-gradient(120%_55%_at_100%_0%,#3a281a,#120d0a_50%,#030303)]"
    >
      <motion.div
        initial={false}
        animate={open ? "visible" : "hidden"}
        variants={{ visible: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } } }}
        className="flex min-h-full flex-col px-(--gutter) pb-8 pt-6"
      >
        <p className="font-serif text-[1.4rem]">{site.name}</p>
        <nav aria-label="Mobile" className="my-auto py-8">
          <ul>
            {navigation.map(({ id, label }) => (
              <motion.li
                key={id}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: easeOut } },
                }}
              >
                <a
                  href={`#${id}`}
                  onClick={onClose}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "flex min-h-12 items-center gap-4 py-1 font-display text-[clamp(1.7rem,4.6svh,2.5rem)]",
                    active === id ? "text-ink" : "text-ink/65",
                  )}
                >
                  {label}
                  {active === id && <span aria-hidden className="h-px flex-1 bg-linear-to-r from-gold to-transparent" />}
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
        <motion.div
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } }}
          className="border-t border-line-strong pt-5"
        >
          <a href={mailHref} className="flex min-h-11 items-center">
            {contactEmail}
          </a>
          <SocialLinks className="mt-3" />
        </motion.div>
      </motion.div>
    </Dialog>
  );
}
