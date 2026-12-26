import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The logo file carries wide empty margins. The frame shows only this area of
 * it, in the file's own pixels, so the original artwork stays untouched.
 */
const file = { src: "/images/zoreno-logo.png", width: 1254, height: 1254 };
const area = { x: 92, y: 500, width: 1066, height: 258 };

interface ZorenoLogoProps {
  /** Sets the displayed width, e.g. "w-48". */
  className?: string;
  /** Rough displayed width in pixels, so a suitably sized file is requested. */
  displayWidth: number;
}

/** The original black and blue logo with its white background dropped out. Needs a light surface. */
export function ZorenoLogo({ className, displayWidth }: ZorenoLogoProps) {
  const scale = file.width / area.width;
  return (
    <span
      className={cn("relative block overflow-hidden", className)}
      style={{ aspectRatio: `${area.width} / ${area.height}` }}
    >
      <Image
        src={file.src}
        alt="ZORENO Technology"
        width={file.width}
        height={file.height}
        sizes={`${Math.round(displayWidth * scale)}px`}
        quality={90}
        draggable={false}
        className="absolute h-auto max-w-none"
        style={{
          // Inline, because a stylesheet would resolve the fragment against its own URL.
          filter: "url(#drop-white)",
          width: `${scale * 100}%`,
          left: `${(-area.x / area.width) * 100}%`,
          top: `${(-area.y / area.height) * 100}%`,
        }}
      />
    </span>
  );
}

/**
 * Makes the logo's white background transparent and keeps its colours: neither
 * black nor its blue contains any red, so 1 - red is the shape of the artwork.
 */
export function LogoFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="drop-white" colorInterpolationFilters="sRGB">
        <feColorMatrix
          values="0 0 0 0 0
                  -0.515 0 0.515 0 0
                  -1 0 1 0 0
                  -1.1 0 0 0 1.08"
        />
      </filter>
    </svg>
  );
}
