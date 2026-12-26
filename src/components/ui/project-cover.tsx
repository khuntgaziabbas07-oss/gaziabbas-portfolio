import Image from "next/image";
import type { Project } from "@/types";

interface ProjectCoverProps {
  project: Project;
  sizes: string;
  /** Load now, even while out of view. */
  eager?: boolean;
}

/** The project's own screenshot, filling a 16:9 frame. */
export function ProjectCover({ project, sizes, eager = false }: ProjectCoverProps) {
  return (
    <Image
      src={project.image.src}
      alt={project.image.alt}
      fill
      quality={90}
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      className="object-cover object-top"
      draggable={false}
    />
  );
}
