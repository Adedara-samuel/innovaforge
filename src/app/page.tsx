import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Partnerships, StatsBand, Testimonials } from "@/components/sections/proof";
import { faqGroups } from "@/content/faq";
import { insights } from "@/content/insights";
import { sinceLabel } from "@/content/proof";
import { SystemDiagram } from "@/components/diagrams/system-diagram";
import { Approach } from "@/components/sections/approach";
import { DetailList } from "@/components/sections/detail-list";
import { ServiceGrid } from "@/components/sections/service-grid";
import { TechMatrix } from "@/components/sections/tech-matrix";
import { ContactCta } from "@/components/ui/cta";
import { Section } from "@/components/ui/section";
import { reasons } from "@/content/company";
import { industries } from "@/content/industries";
import { projects } from "@/content/projects";
import { technology } from "@/content/technology";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata("Technology & Digital Transformation", site.description, "/"),
  title: { absolute: `${site.name} | Technology & Digital Transformation` },
};

const divisions = [
  { name: "Build", text: "Products and enterprise systems designed around your operations.", links: [["Software Engineering", "software-engineering"], ["Enterprise & Integration", "enterprise-integration"], ["Healthcare Technology", "healthcare-technology"]] },
  { name: "Run", text: "The infrastructure, testing and security that keep systems dependable.", links: [["Cloud & DevOps", "cloud-devops"], ["Quality & Security", "quality-security"]] },
  { name: "Advance", text: "Direction, skills and research for what your organisation needs next.", links: [["Consulting & Transformation", "consulting"], ["IT Academy", "it-academy"], ["Innovation & Research", "innovation-research"]] },
];

const stack = technology.flatMap((t) => t.items);

const homeFaq = [
  "How does an engagement start?",
  "How do you price projects?",
  "Who owns the software you build?",
  "What happens after go-live?",
];

const solutions = [
  { title: "Hospital information platform", text: "Registration, clinical records, laboratory, radiology and billing connected through HL7 and FHIR.", href: "/services/healthcare-technology" },
  { title: "Enterprise operations suite", text: "HR, payroll, inventory, documents and approvals sharing one data model and access policy.", href: "/services/enterprise-integration" },
  { title: "Cloud delivery foundation", text: "Environments defined as code, automated releases, monitoring and tested recovery.", href: "/services/cloud-devops" },
];

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden">
        <div aria-hidden className="aurora" />
        <div aria-hidden className="blueprint blueprint-pan absolute inset-0" />
        <div className="shell relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="hero-in">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
              <span aria-hidden className="live-dot size-2 rounded-full bg-cyan" />
              Technology &amp; digital transformation{sinceLabel ? ` · ${sinceLabel}` : ", built in Nigeria"}
            </p>
            <h1 className="mt-6">
              <span className="hero-line">Engineering the Future.</span>
              <span className="hero-line text-gradient">Transforming Possibilities.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg text-muted">We design, engineer and deliver intelligent technology solutions that help businesses innovate, scale and operate smarter.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/services" className="btn btn-primary">Explore Our Solutions <ArrowRight aria-hidden className="arrow size-4" /></Link>
              <Link href="/contact" className="btn btn-secondary">Let&apos;s Discuss Your Project</Link>
            </div>
          </div>
          <div className="hero-art"><SystemDiagram /></div>
        </div>
        <div className="relative border-y border-line bg-ink/60 py-5 backdrop-blur">
          <p className="sr-only">Technologies we work with: {stack.join(", ")}</p>
          <div aria-hidden className="marquee overflow-hidden">
            <ul className="marquee-track">
              {[...stack, ...stack].map((t, i) => (
                <li key={i} className="flex items-center gap-10 pr-10 font-display text-lg whitespace-nowrap text-muted/80">
                  {t}<span className="size-1.5 rotate-45 bg-cyan/70" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <StatsBand />

      <section className="section" aria-labelledby="intro">
        <div data-reveal className="shell grid gap-8 lg:grid-cols-2 lg:gap-12">
          <h2 id="intro">{site.motto}</h2>
          <div className="max-w-xl space-y-4 text-muted">
            <p>InnovaForge Technologies Limited is a Nigerian technology and digital transformation company. We engineer software and enterprise systems, build the cloud infrastructure they run on, and connect them to the systems you already depend on.</p>
            <p>We work with organisations that need technology to hold up in daily operation: documented, tested, secure and owned by the people who use it.</p>
            <p><Link href="/about" className="link">Read about the company</Link></p>
          </div>
        </div>
      </section>

      <Partnerships />

      <Section title="Core capabilities" lead="Eight divisions that can be engaged individually or combined into one delivery programme.">
        <ServiceGrid />
      </Section>

      <Section title="How the divisions work together" lead="Most programmes need more than one discipline. Ours are organised around building, running and advancing technology.">
        <div data-reveal="stagger" className="grid gap-6 lg:grid-cols-3">
          {divisions.map((d, n) => (
            <div key={d.name} className="card spotlight p-7">
              <p className="font-mono text-xs tracking-[.2em] text-cyan">0{n + 1}</p>
              <h3 className="mt-3 text-2xl">{d.name}</h3>
              <p className="mt-2 text-muted">{d.text}</p>
              <ul className="mt-6 divide-y divide-line border-t border-line">
                {d.links.map(([label, slug]) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="group flex items-center justify-between py-3 transition-colors hover:text-cyan">
                      {label}<ArrowRight aria-hidden className="arrow size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Featured solutions" lead="Representative solution designs we engineer. They describe capability, not completed client engagements.">
        <ul data-reveal="stagger" className="grid gap-6 lg:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.title} className="card spotlight overflow-hidden p-7">
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-violet via-cyan to-transparent" />
              <h3>{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
              <Link href={s.href} className="link group mt-5 inline-flex items-center gap-1.5">See the capability <ArrowRight aria-hidden className="arrow size-4" /></Link>
            </li>
          ))}
        </ul>
        {projects.length > 0 && (
          <ul data-reveal="stagger" className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug} className="card spotlight p-6">
                <h3><Link className="hover:text-cyan" href={`/work/${p.slug}`}>{p.name}</Link></h3>
                <p className="mt-2 text-sm text-muted">{p.industry}</p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-10"><Link href="/work" className="link">How we present our work</Link></p>
      </Section>

      <Section title="Industries we serve" lead="Each sector brings its own records, regulations and failure costs.">
        <ul data-reveal="stagger" className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i) => (
            <li key={i.slug} className="border-t border-line">
              <Link href={`/industries#${i.slug}`} className="group flex items-center justify-between py-4 font-display text-lg transition-[color,padding] duration-300 hover:pl-2 hover:text-cyan">
                {i.name}<ArrowRight aria-hidden className="size-4 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Our engineering approach" lead="A delivery sequence with a visible result at every stage.">
        <Approach />
      </Section>

      <Section title="Technology stack" lead="Established tools, chosen for the problem and for who will maintain the result.">
        <TechMatrix />
      </Section>

      <Section title="Why organisations choose InnovaForge">
        <DetailList items={reasons} />
      </Section>

      <Testimonials />

      <Section eyebrow="Insights" title="Practical guidance from our practice" lead="How we think about integration, data protection, modernisation and delivery.">
        <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-3">
          {insights.slice(0, 3).map((i) => (
            <li key={i.slug}>
              <Link href={`/insights/${i.slug}`} className="card spotlight group flex h-full flex-col p-7">
                <span className="font-mono text-xs uppercase tracking-[.2em] text-cyan">{i.category}</span>
                <h3 className="mt-4 text-xl transition-colors group-hover:text-cyan">{i.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted">{i.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-cyan">Read the guide <ArrowRight aria-hidden className="arrow size-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10"><Link href="/insights" className="link">All insights</Link></p>
      </Section>

      <Section eyebrow="FAQ" title="Questions clients ask first">
        <div data-reveal className="divide-y divide-line border-y border-line">
          {faqGroups.flatMap((g) => g.items).filter((f) => homeFaq.includes(f.q)).map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium transition-colors hover:text-cyan">
                {f.q}<Plus aria-hidden className="size-5 shrink-0 text-cyan transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="menu-in max-w-3xl pb-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10"><Link href="/faq" className="link">See all questions</Link></p>
      </Section>

      <ContactCta />
    </>
  );
}
