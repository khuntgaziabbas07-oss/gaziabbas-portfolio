import type { Testimonial } from "@/types";

/**
 * Proposed wording, not verified quotations. While `approved` is false the
 * draft is labelled as pending, and its wording is left out of production
 * builds. Set `approved: true` once the person has agreed to the text.
 */
const testimonialEntries: Testimonial[] = [
  {
    name: "Naeem Bhojani",
    role: "Photography Website Client",
    context: "Photography website and dashboard",
    quote:
      "GaziAbbas Khunt did an excellent job understanding my requirements and translating them into a professional website experience. His attention to detail, willingness to improve the design and commitment to delivering quality work made the overall collaboration a great experience. I appreciate his technical approach and dedication throughout the project.",
    approved: false,
  },
  {
    name: "Kazim Noorani",
    role: "Infigrity Co-founder",
    context: "Full stack development at Infigrity",
    quote:
      "GaziAbbas Khunt demonstrates a strong passion for development and a genuine willingness to learn and improve. He approaches technical challenges with a positive mindset, pays attention to implementation details and consistently works towards building quality digital solutions. His dedication and interest in modern technologies are valuable strengths.",
    approved: false,
  },
];

/** Kept in its own file and imported by server components only, so withheld wording never reaches the browser. */
export const testimonials: Testimonial[] = testimonialEntries.map((entry) =>
  entry.approved || process.env.NODE_ENV !== "production" ? entry : { ...entry, quote: null },
);
