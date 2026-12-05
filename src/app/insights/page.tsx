import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { insights, readingMinutes } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Insights", "Practical guides on healthcare integration, data protection, legacy modernisation, delivery pipelines and technology decisions.", "/insights");

export default function Insights() {
  const [lead, ...rest] = insights;
  return (
    <>
      <PageHero title="Insights" lead="Practical guidance from our engineering practice: how we approach integration, security, modernisation and delivery." />
      <section className="section">
        <div className="shell">
          <Link data-reveal href={`/insights/${lead.slug}`} className="card spotlight group grid gap-8 p-8 md:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-cyan">Featured · {lead.category}</p>
              <h2 className="mt-4 transition-colors group-hover:text-cyan">{lead.title}</h2>
            </div>
            <div>
              <p className="text-lg text-muted">{lead.summary}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-cyan">Read the guide <ArrowRight aria-hidden className="arrow size-4" /></p>
            </div>
          </Link>
        </div>
      </section>
      <Section title="All guides" lead="Each guide is written for the people who commission and run systems, not only the engineers who build them.">
        <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((i) => (
            <li key={i.slug}>
              <Link href={`/insights/${i.slug}`} className="card spotlight group flex h-full flex-col p-7">
                <p className="flex items-center justify-between text-xs text-muted">
                  <span className="font-mono uppercase tracking-[.2em] text-cyan">{i.category}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock aria-hidden className="size-3.5" />{readingMinutes(i)} min read</span>
                </p>
                <h3 className="mt-4 text-xl transition-colors group-hover:text-cyan">{i.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted">{i.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-cyan">Read <ArrowRight aria-hidden className="arrow size-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <ContactCta title="Facing one of these problems?" text="Tell us about your systems and constraints. We will tell you honestly where to start." />
    </>
  );
}
