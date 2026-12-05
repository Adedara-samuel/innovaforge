import Link from "next/link";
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
