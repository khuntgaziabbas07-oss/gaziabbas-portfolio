import { LightDivider } from "@/components/motion/light-divider";
import { TechBoard } from "@/components/sections/tech-board";
import { technologies } from "@/data/content";
import { withIcons } from "@/lib/tech-icons";

export function TechStack() {
  return (
    <section id="stack" className="relative">
      <LightDivider from="left" />
      <div className="shell section-space">
        <TechBoard technologies={withIcons(technologies)} />
      </div>
    </section>
  );
}
