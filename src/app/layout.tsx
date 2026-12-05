import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/ibm-plex-sans";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { JsonLd } from "@/components/ui/json-ld";
import { services } from "@/content/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Technology & Digital Transformation`, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.shortName,
};

export const viewport: Viewport = { themeColor: "#10123a" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.svg`,
  slogan: site.motto,
  description: site.description,
  ...(site.email && { email: site.email }),
  ...(site.phone && { telephone: site.phone }),
  address: { "@type": "PostalAddress", addressCountry: "NG", ...(site.address && { streetAddress: site.address }) },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" data-theme={process.env.NEXT_PUBLIC_THEME === "classic" ? "classic" : "brand"} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed! focus:left-3 focus:top-3 focus:z-50">Skip to content</a>
        <Header services={services.map(({ slug, short, summary }) => ({ slug, short, summary }))} />
        <main id="main">{children}</main>
        <Footer />
        <MotionProvider />
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
