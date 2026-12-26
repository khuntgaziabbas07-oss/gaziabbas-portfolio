import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { Zoreno } from "@/components/sections/zoreno";

import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import { structuredData } from "@/lib/structured-data";

/** The sharing image comes from opengraph-image.jpg and twitter-image.jpg beside this file. */
export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  keywords: [
    site.name,
    site.brand,
    "Full Stack Developer",
    "Freelance web developer",
    "Next.js developer",
    "React developer",
    "Web developer in Ahmedabad",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    ...(siteUrl && { url: "/" }),
    title: site.title,
    description: site.socialDescription,
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.socialDescription },
};

/** Sections follow the order of the navigation. */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div id="home">
        <Hero />
      </div>
      <About />
      <Projects />
      <Services />
      <Process />
      <Experience />
      <Zoreno />
      <TechStack />
      <Education />
      <Testimonials />
      <Contact />
    </>
  );
}
