import { ProjectSlider } from "@/components/sections/project-slider";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="relative isolate overflow-clip pb-[clamp(6rem,9vw,8rem)] pt-24 xl:pt-[clamp(5.75rem,11svh,8rem)]">
      {/* Targets for direct links to a project; the slider turns to match. */}
      {projects.map(({ id }) => (
        <span key={id} id={`project-${id}`} aria-hidden className="absolute top-0" />
      ))}
      <ProjectSlider projects={projects} />
    </section>
  );
}
