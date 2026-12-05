import Link from "next/link";
import { LifeBuoy, Search, Target, Users } from "lucide-react";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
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
      <Section eyebrow="Engagement models" title="Ways to work with us" lead="Pick the model that matches how certain your scope is. Many clients start with an assessment and move to a project or team.">
        <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {models.map(({ icon: Icon, ...m }) => (
            <li key={m.title} className="card spotlight flex flex-col p-7">
              <Icon aria-hidden className="size-6 text-cyan" strokeWidth={1.6} />
              <h3 className="mt-5">{m.title}</h3>
              <p className="mt-2 text-sm text-muted">{m.text}</p>
              <p className="mt-5 border-t border-line pt-4 text-sm"><span className="text-cyan">Best when:</span> {m.best}</p>
            </li>
          ))}
        </ul>
      </Section>
      <ContactCta />
    </>
  );
}

const models = [
  { icon: Search, title: "Assessment", text: "A short, fixed-price review of a system, process or plan, ending in written findings and a prioritised roadmap.", best: "you need clarity before committing a budget." },
  { icon: Target, title: "Fixed-scope project", text: "Agreed deliverables, timeline and price, paid in milestones tied to working results you can see.", best: "requirements are understood and unlikely to change much." },
  { icon: Users, title: "Dedicated team", text: "Engineers, testers and a delivery lead working as an extension of your organisation, reprioritised as you learn.", best: "the product will evolve over many months." },
  { icon: LifeBuoy, title: "Support and operations", text: "Monitoring, fixes, updates and small improvements under a written service agreement with defined response times.", best: "a system is live and must stay dependable." },
];
