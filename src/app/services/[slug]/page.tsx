import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailList } from "@/components/sections/detail-list";
import { Flow } from "@/components/diagrams/flow";
import { ContactCta } from "@/components/ui/cta";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  return s ? pageMetadata(s.name, s.summary, `/services/${s.slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const academy = s.slug === "it-academy";
  return (
    <>
      <PageHero title={s.name} lead={s.summary}>
        <Link href={`/contact?service=${s.slug}`} className="btn btn-primary">{s.cta}</Link>
        {academy && <Link href="/academy" className="btn btn-secondary">View training programmes</Link>}
        <Link href="/services" className="btn btn-secondary">All services</Link>
      </PageHero>
      <section className="section">
        <div data-reveal className="shell grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2>The problem we solve</h2>
            <p className="mt-5 max-w-2xl text-lg text-muted">{s.problem}</p>
          </div>
          <div>
            <h3 className="mb-5">What you receive</h3>
            <Flow label="Deliverables" steps={s.deliverables} />
          </div>
        </div>
      </section>
      <Section title="Capabilities">
        <DetailList items={s.capabilities} />
      </Section>
      <ContactCta label={s.cta} href={`/contact?service=${s.slug}`} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: s.name,
        description: s.summary,
        url: `${site.url}/services/${s.slug}`,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Country", name: "Nigeria" },
      }} />
    </>
  );
}
