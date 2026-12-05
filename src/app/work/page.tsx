import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { blueprints } from "@/content/blueprints";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Our Work", "How InnovaForge documents projects: problem, solution, technology and verified outcomes.", "/work");

const record = [
  { title: "Problem", detail: "What was not working, for whom, and what it cost to leave unchanged." },
  { title: "Solution", detail: "What was designed and delivered, including the important trade-offs." },
  { title: "Technology", detail: "The languages, platforms and integrations used." },
  { title: "Outcomes", detail: "Results that can be verified, and nothing that cannot." },
];

export default function Work() {
  return (
    <>
      <PageHero title="Our Work" lead="We publish a project only when its details are accurate and we have permission to share them." />
      {projects.length > 0 ? (
        <Section title="Case studies">
          <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <li key={p.slug} className="card spotlight p-7">
                <p className="text-sm text-muted">{p.industry}</p>
                <h3 className="mt-1 text-2xl"><Link className="hover:text-cyan" href={`/work/${p.slug}`}>{p.name}</Link></h3>
                <p className="mt-3 text-muted">{p.overview}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : (
        <Section title="Case studies are being prepared">
          <p className="max-w-2xl text-muted">No case studies are published yet. If you are assessing us for a project, ask for a conversation about how we would approach your specific problem.</p>
          <Link href="/contact" className="btn btn-primary mt-8">Discuss your project</Link>
        </Section>
      )}
      <Section eyebrow="Solution blueprints" title="How we approach common problems" lead="Reference designs for systems we engineer. They show our approach and capability; they are not descriptions of completed client engagements.">
        <ul data-reveal="stagger" className="grid gap-6 lg:grid-cols-2">
          {blueprints.map((b) => (
            <li key={b.title} className="card spotlight flex flex-col p-7 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[.2em] text-cyan">{b.sector}</p>
              <h3 className="mt-3 text-2xl">{b.title}</h3>
              <p className="mt-3 text-muted"><span className="text-text">The problem:</span> {b.problem}</p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-muted">
                {b.approach.map((a) => <li key={a} className="flex gap-3"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />{a}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <ul className="flex flex-wrap gap-1.5">
                  {b.stack.map((s) => <li key={s} className="rounded-md border border-line px-2.5 py-1 text-xs">{s}</li>)}
                </ul>
                <Link href={b.href} className="link group inline-flex items-center gap-1.5 text-sm">Related service <ArrowRight aria-hidden className="arrow size-4" /></Link>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="What each case study records">
        <dl data-reveal="stagger" className="grid gap-x-10 sm:grid-cols-2">
          {record.map((r) => (
            <div key={r.title} className="border-t border-line py-6">
              <dt className="font-display text-lg font-semibold">{r.title}</dt>
              <dd className="mt-2 text-muted">{r.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <ContactCta />
    </>
  );
}
