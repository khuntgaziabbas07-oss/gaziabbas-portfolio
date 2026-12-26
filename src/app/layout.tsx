import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Display, Outfit } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { TravellingLight } from "@/components/motion/travelling-light";
import { LogoFilter } from "@/components/ui/brand-logo";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const caslon = Libre_Caslon_Display({
  variable: "--font-caslon",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/** Shared by every route. What describes the homepage itself is in page.tsx, so error pages never claim to be it. */
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: site.title, template: `%s | ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.name, ...(siteUrl && { url: siteUrl }) }],
  creator: site.name,
  publisher: site.name,
};

export const viewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${caslon.variable} antialiased`}
    >
      <body className="font-sans">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-veil]{display:none}`}</style>
        </noscript>
        <LogoFilter />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-ui bg-ink px-4 py-3 font-medium text-void focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <TravellingLight />
          <Header />
          <main id="main" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
