import Link from "next/link";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Services", "Eight technology divisions: software, cloud and DevOps, enterprise integration, healthcare, consulting, quality and security, training and research.", "/services");

export default function Services() {
  return (
    <>
      <PageHero title="Eight divisions, one engineering standard" lead="Choose a single capability or combine them into a programme that covers strategy, build, operation and skills." />
      {services.map((s) => (
        <section key={s.slug} id={s.slug} className="section">
          <div data-reveal className="shell grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2>{s.name}</h2>
              <p className="mt-5 max-w-xl text-muted">{s.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/services/${s.slug}`} className="btn btn-secondary">Explore {s.short}</Link>
                <Link href={`/contact?service=${s.slug}`} className="btn btn-primary">{s.cta}</Link>
              </div>
            </div>
            <ul className="grid content-start gap-x-8 sm:grid-cols-2">
              {s.capabilities.map((c) => <li key={c.title} className="border-t border-line py-3">{c.title}</li>)}
            </ul>
          </div>
        </section>
      ))}
      <ContactCta />
    </>
  );
}
