import type { Project } from "@/types";

/** Screenshots are 16:9, which is the shape of the frames they appear in. */
export const projects: Project[] = [
  {
    id: "photography-admin",
    name: "Photography Website & Admin Dashboard",
    category: "Website and management dashboard",
    client: "Naeem Bhojani",
    summary:
      "A professional photography website with its own management dashboard, giving the studio one organized place to manage website content and client-facing information.",
    contribution:
      "Developed the photography website, and designed and developed the dashboard behind it, covering the gallery, services, testimonials, contact enquiries and website content.",
    highlights: [
      "Dashboard UI",
      "Gallery Management",
      "Services Management",
      "Testimonials Management",
      "Contact Enquiries",
      "Website Content Management",
    ],
    tech: [],
    image: {
      src: "/images/Naeem Bhojani Admin Dashboard.png",
      alt: "The admin dashboard of the Naeem Bhojani photography website",
    },
    closeUps: [
      { x: 1014, y: 366, width: 648, height: 292, caption: "Quick actions lead to each part of the site" },
      { x: 872, y: 662, width: 788, height: 262, caption: "The most recent photographs in the gallery" },
    ],
    glow: "150 98 44",
    url: null,
  },
  {
    id: "veyro-sports",
    name: "VEYRO Sports",
    category: "Sportswear website",
    client: null,
    summary:
      "A modern sportswear and custom teamwear website focused on an engaging shopping experience and premium visual presentation.",
    contribution:
      "Designed and developed the website, including the homepage, product presentation, category navigation and responsive layouts.",
    highlights: [
      "Premium Homepage Design",
      "Responsive UI",
      "Product Presentation",
      "Category Navigation",
      "User Experience",
    ],
    tech: [],
    image: { src: "/images/Veyro-Sports.png", alt: "The VEYRO Sports website homepage" },
    closeUps: [
      { x: 858, y: 62, width: 720, height: 466, caption: "The homepage opens on the product itself" },
      { x: 40, y: 546, width: 1300, height: 280, caption: "Browsing by sport, and the custom jersey section" },
    ],
    glow: "142 88 36",
    url: null,
  },
  {
    id: "infigrity",
    name: "Infigrity IT Services",
    category: "Corporate website",
    client: null,
    summary:
      "A professional IT services company website, presenting digital solutions, business services and technology capabilities through a modern corporate interface.",
    contribution:
      "Worked on the corporate interface, including service presentation, responsive design and a business-focused layout.",
    highlights: ["Professional UI", "Service Presentation", "Responsive Design", "Business-Focused Layout"],
    tech: [],
    image: { src: "/images/Infigrity-Website.png", alt: "The Infigrity IT Services website homepage" },
    closeUps: [
      { x: 640, y: 104, width: 1000, height: 470, caption: "Services are one click away from the first screen" },
      { x: 56, y: 712, width: 1260, height: 214, caption: "Each service has its own card" },
    ],
    glow: "44 70 112",
    url: null,
  },
];
