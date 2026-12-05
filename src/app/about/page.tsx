import { Approach } from "@/components/sections/approach";
import { DetailList } from "@/components/sections/detail-list";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { values } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About Us", "The identity, vision, mission, values and engineering approach of InnovaForge Technologies Limited.", "/about");

export default function About() {
  return (
    <>
      <PageHero title="A technology company built around engineering discipline" lead="InnovaForge Technologies Limited helps organisations turn operational problems and new ideas into dependable digital systems." />
      <Section title="Why InnovaForge exists">
        <div data-reveal="stagger" className="grid gap-8 text-muted lg:grid-cols-2 lg:gap-12">
          <p>Many organisations have the ambition to digitise but inherit the same obstacles: tools that do not talk to each other, software nobody can safely change, and infrastructure that depends on one person&apos;s memory.</p>
          <p>InnovaForge was formed to close that gap. The name describes the work: new ideas, forged into working systems through design, testing and careful operation. We are rooted in Nigeria and hold ourselves to international engineering standards.</p>
        </div>
      </Section>
      <section className="section bg-panel">
        <div data-reveal="stagger" className="shell grid gap-12 lg:grid-cols-2">
          <div className="border-l-2 border-cyan pl-6">
            <h2>Vision</h2>
            <p className="mt-4 text-lg text-muted">To become a globally recognised technology company driving innovation, digital transformation and sustainable technological advancement.</p>
          </div>
          <div className="border-l-2 border-violet pl-6">
            <h2>Mission</h2>
            <p className="mt-4 text-lg text-muted">To empower businesses and organisations with innovative, reliable and scalable technology solutions that solve real-world problems and create measurable value.</p>
          </div>
        </div>
      </section>
      <Section title="Core values" lead="The standards we expect of our work and of each other.">
        <DetailList items={values} />
      </Section>
      <Section title="How we work">
        <Approach />
      </Section>
      <ContactCta />
    </>
  );
}
