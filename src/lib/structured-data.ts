import { degree, experience, services, technologies } from "@/data/content";
import { projects } from "@/data/projects";
import { contactEmail, contactPhone, portrait, site, socials, zorenoUrl } from "@/data/site";
import { absoluteUrl } from "@/lib/site-url";

const home = absoluteUrl("/");
const id = (name: string) => `${home}#${name}`;
const ref = (name: string) => ({ "@id": id(name) });

/** The city only: there is no public business address. */
const address = {
  "@type": "PostalAddress",
  addressLocality: "Ahmedabad",
  addressRegion: "Gujarat",
  addressCountry: "IN",
};

const profiles = socials.filter(({ id, href }) => href && (id === "instagram" || id === "linkedin"));
const employer = experience.find(({ kind }) => kind === "employment");

/** Everything the page says about itself, as one linked graph with a single entry per thing. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: home,
      name: site.name,
      alternateName: `${site.name} Portfolio`,
      description: site.description,
      inLanguage: "en",
      publisher: ref("person"),
    },
    {
      "@type": "ProfilePage",
      "@id": id("page"),
      url: home,
      name: site.title,
      description: site.description,
      inLanguage: "en",
      isPartOf: ref("website"),
      mainEntity: ref("person"),
      hasPart: projects.map((project) => ref(`project-${project.id}`)),
    },
    {
      "@type": "Person",
      "@id": id("person"),
      name: site.name,
      givenName: "GaziAbbas",
      familyName: "Khunt",
      jobTitle: site.role,
      description: site.description,
      url: home,
      image: absoluteUrl(portrait.src),
      email: contactEmail,
      telephone: contactPhone,
      address,
      ...(employer && { worksFor: { "@type": "Organization", name: employer.organisation } }),
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: degree.institution,
        alternateName: degree.shortName,
      },
      knowsAbout: technologies.map(({ name }) => name),
      ...(profiles.length > 0 && { sameAs: profiles.map(({ href }) => href) }),
    },
    {
      "@type": "ProfessionalService",
      "@id": id("zoreno"),
      name: site.brand,
      alternateName: "ZORENO",
      description:
        "The independent freelance development brand of GaziAbbas Khunt, for business websites, custom web applications and UI/UX implementation.",
      url: zorenoUrl ?? id("zoreno"),
      logo: absoluteUrl("/images/zoreno-logo.png"),
      image: absoluteUrl("/images/zoreno-logo.png"),
      founder: ref("person"),
      email: contactEmail,
      telephone: contactPhone,
      address,
      makesOffer: services.map(({ title, description }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title, description },
      })),
    },
    ...projects.map((project) => ({
      "@type": "CreativeWork",
      "@id": id(`project-${project.id}`),
      name: project.client ? `${project.name} for ${project.client}` : project.name,
      genre: project.category,
      description: project.summary,
      image: absoluteUrl(project.image.src),
      // "Worked on" the company site, as its description says; "designed and developed" the others.
      [project.id === "infigrity" ? "contributor" : "creator"]: ref("person"),
      ...(project.url && { url: project.url }),
    })),
  ],
};
