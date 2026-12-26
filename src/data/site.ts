import type { ImageAsset, NavItem, SocialLink } from "@/types";

export const site = {
  name: "GaziAbbas Khunt",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer & Freelancer",
  title: "GaziAbbas Khunt | Full Stack Developer & Freelancer",
  brand: "ZORENO Technology",
  /** For search results, which cut off after about 155 characters. */
  description:
    "GaziAbbas Khunt is a full stack developer and freelancer in Ahmedabad, India, building fast, scalable websites and web apps with React, Next.js and Node.js.",
  /** For link previews, where the name is already in the title. */
  socialDescription:
    "Modern, scalable websites and web applications, designed and engineered with care. Explore selected projects and get in touch.",
};

export const contactEmail = "khuntgaziabbas07@gmail.com";
export const contactPhone = "+91 6355889878";
export const contactLocation = "Ahmedabad, Gujarat, India";

export const mailHref = `mailto:${contactEmail}`;
export const phoneHref = `tel:${contactPhone.replace(/[^+\d]/g, "")}`;

/** PLACEHOLDERS: Instagram and LinkedIn need their full profile URLs in `href`. */
export const socials: SocialLink[] = [
  { id: "whatsapp", label: "WhatsApp", href: `https://wa.me/${contactPhone.replace(/\D/g, "")}` },
  { id: "phone", label: "Call", href: phoneHref },
  { id: "email", label: "Email", href: mailHref },
  { id: "instagram", label: "Instagram", href: null },
  { id: "linkedin", label: "LinkedIn", href: null },
];

export const portrait: ImageAsset = {
  src: "/images/gazi-abbas.png",
  alt: "GaziAbbas Khunt in a black blazer and white shirt",
};

export const campusImage: ImageAsset = {
  src: "/images/ssccm-college.png",
  alt: "The Swami Sahjanand College of Commerce and Management building in Bhavnagar",
};

/** The live ZORENO website. While null, its call to action leads to the contact section. */
export const zorenoUrl: string | null = null;

export const navigation: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "zoreno", label: "ZORENO" },
  { id: "education", label: "Education" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];
