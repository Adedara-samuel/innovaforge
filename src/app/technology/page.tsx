import { SystemDiagram } from "@/components/diagrams/system-diagram";
import { TechMatrix } from "@/components/sections/tech-matrix";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Technology", "InnovaForge technology capabilities across frontend, backend, mobile, cloud, DevOps, infrastructure, databases, testing and integration.", "/technology");

export default function Technology() {
  return (
    <>
      <PageHero title="The technology we engineer with" lead="We favour mature, widely supported tools that your team can hire for and maintain." />
      <Section title="Capability by layer"><TechMatrix /></Section>
      <section className="section">
        <div data-reveal className="shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2>A reference architecture</h2>
            <p className="mt-5 max-w-xl text-muted">Clear layers let each part be tested, scaled and replaced on its own. We adapt the shape to the workload; a small system does not need the machinery of a large one.</p>
          </div>
          <SystemDiagram />
        </div>
      </section>
      <ContactCta title="Not sure which stack fits?" text="Describe the system and its constraints. We will recommend an approach and explain the trade-offs." />
    </>
  );
}
