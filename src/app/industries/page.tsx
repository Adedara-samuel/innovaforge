import { AlertTriangle, ShieldCheck } from "lucide-react";
import { Flow } from "@/components/diagrams/flow";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Industries", "Technology solutions for healthcare, finance, education, manufacturing, logistics, government, retail and corporate organisations.", "/industries");

export default function Industries() {
  return (
    <>
      <PageHero title="Systems shaped by the sector they serve" lead="We start from how work and records move through your industry, the rules it operates under and the conditions on the ground, then design the technology around that path." />

      <nav aria-label="Sectors" className="sticky top-16 z-30 border-y border-line bg-ink/80 backdrop-blur-xl">
        <ul className="shell flex gap-1 overflow-x-auto py-2 text-sm whitespace-nowrap">
          {industries.map((i) => (
            <li key={i.slug}><a href={`#${i.slug}`} className="block rounded-full px-3.5 py-1.5 text-muted transition-colors hover:bg-panel hover:text-text">{i.name}</a></li>
          ))}
        </ul>
      </nav>

      {industries.map((i, n) => (
        <section key={i.slug} id={i.slug} className="section scroll-mt-32">
          <div data-reveal className="shell grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <p className="font-mono text-xs tracking-[.2em] text-cyan">{String(n + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}</p>
              <h2 className="mt-3">{i.name}</h2>
              <p className="mt-5 max-w-xl text-lg text-muted">{i.need}</p>
              <h3 className="mt-8">Typical systems</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {i.systems.map((s) => <li key={s} className="rounded-md border border-line px-3 py-1.5 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan">{s}</li>)}
              </ul>
            </div>
            <Flow label={`Typical ${i.name} workflow`} steps={i.flow} />
          </div>
          <div data-reveal="stagger" className="shell mt-12 grid gap-6 md:grid-cols-2">
            <div className="card spotlight p-7">
              <h3 className="flex items-center gap-2.5"><AlertTriangle aria-hidden className="size-5 text-cyan" /> Common challenges</h3>
              <ul className="mt-5 space-y-3 text-muted">
                {i.challenges.map((c) => <li key={c} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-cyan" />{c}</li>)}
              </ul>
            </div>
            <div className="card spotlight p-7">
              <h3 className="flex items-center gap-2.5"><ShieldCheck aria-hidden className="size-5 text-violet" /> Standards and regulation we design for</h3>
              <ul className="mt-5 space-y-3 text-muted">
                {i.context.map((c) => <li key={c} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-violet" />{c}</li>)}
              </ul>
            </div>
          </div>
        </section>
      ))}
      <section className="pb-12">
        <p className="shell text-sm text-muted">Regulatory references are general orientation for planning, not legal advice. Requirements change; we confirm the current position with your compliance team on each engagement.</p>
      </section>
      <ContactCta />
    </>
  );
}
