import type { ReactNode } from "react";
import { LineReveal, type HeadingEnter } from "@/components/motion/line-reveal";
import { Reveal } from "@/components/motion/reveal";

interface SectionHeadingProps {
  /** One entry per line. */
  lines: ReactNode[];
  children?: ReactNode;
  className?: string;
  enter?: HeadingEnter;
}

export function SectionHeading({ lines, children, className, enter }: SectionHeadingProps) {
  return (
    <div className={className}>
      <LineReveal lines={lines} enter={enter} className="font-display text-section" />
      {children && (
        <Reveal className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">{children}</Reveal>
      )}
    </div>
  );
}
