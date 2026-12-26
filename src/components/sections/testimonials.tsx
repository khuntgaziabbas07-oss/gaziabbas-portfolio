import { AmbientLight } from "@/components/motion/ambient-light";
import { LightDivider } from "@/components/motion/light-divider";
import { TestimonialSlider } from "@/components/sections/testimonial-slider";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative isolate overflow-clip">
      <LightDivider from="right" />
      <AmbientLight className="-right-40 top-20 size-[64rem]" />
      <div className="shell section-space">
        <TestimonialSlider testimonials={testimonials} />
      </div>
    </section>
  );
}
