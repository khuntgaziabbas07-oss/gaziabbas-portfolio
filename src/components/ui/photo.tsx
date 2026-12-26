import Image from "next/image";
import { cn } from "@/lib/cn";
import type { CSSProperties } from "react";
import type { ImageAsset } from "@/types";

interface PhotoProps {
  image: ImageAsset;
  sizes: string;
  className?: string;
  /** For the first screen: load at once, ahead of other images. */
  priority?: boolean;
  /** Custom properties for the classes above. */
  style?: Record<`--${string}`, string>;
}

/** A photograph that fills its parent. */
export function Photo({ image, sizes, className, priority = false, style }: PhotoProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      quality={90}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      draggable={false}
      style={style as CSSProperties}
      className={cn("object-cover", className)}
    />
  );
}
