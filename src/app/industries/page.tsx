import { Flow } from "@/components/diagrams/flow";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Industries", "Technology solutions for healthcare, finance, education, manufacturing, logistics, government, retail and corporate organisations.", "/industries");

export default function Industries() {
  return (
    <>
      <PageHero title="Systems shaped by the sector they serve" lead="We start from how work and records move through your industry, then design the technology around that path." />
      {industries.map((i) => (
        <section key={i.slug} id={i.slug} className="section">
          <div data-reveal className="shell grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <h2>{i.name}</h2>
              <p className="mt-5 max-w-xl text-lg text-muted">{i.need}</p>
              <h3 className="mt-8">Typical systems</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {i.systems.map((s) => <li key={s} className="rounded-md border border-line px-3 py-1.5 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan">{s}</li>)}
              </ul>
            </div>
            <Flow label={`Typical ${i.name} workflow`} steps={i.flow} />
          </div>
        </section>
      ))}
      <ContactCta />
    </>
  );
}
