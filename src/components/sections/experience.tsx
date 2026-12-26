import { LightDivider } from "@/components/motion/light-divider";
import { Timeline } from "@/components/sections/timeline";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" className="relative isolate overflow-clip">
      <LightDivider />
      <div className="shell section-space">
        <SectionHeading lines={["Professional Experience"]} className="flex flex-col items-center text-center">
          <p>One craft, practised in two settings: as part of a team, and under my own name.</p>
        </SectionHeading>
        <Timeline entries={experience} />
      </div>
    </section>
  );
}
