import Link from "next/link";
import { Plus } from "lucide-react";
import { ContactCta } from "@/components/ui/cta";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { faqGroups } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Frequently Asked Questions", "How engagements start, how pricing works, who owns the code, security, support and training at InnovaForge.", "/faq");

export default function Faq() {
  return (
    <>
      <PageHero title="Frequently asked questions" lead="Straight answers about how we work, what it costs and what you receive." />
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <nav aria-label="Question groups" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((g) => (
                <li key={g.group}><a href={`#${slug(g.group)}`} className="block rounded-lg px-3 py-2 text-muted transition-colors hover:bg-panel hover:text-text">{g.group}</a></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {faqGroups.map((g) => (
              <section key={g.group} id={slug(g.group)} className="scroll-mt-28" data-reveal>
                <h2 className="text-2xl!">{g.group}</h2>
                <div className="mt-6 divide-y divide-line border-y border-line">
                  {g.items.map((f) => (
                    <details key={f.q} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium transition-colors hover:text-cyan">
                        {f.q}
                        <Plus aria-hidden className="size-5 shrink-0 text-cyan transition-transform duration-300 group-open:rotate-45" />
                      </summary>
                      <p className="menu-in max-w-3xl pb-6 text-muted">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
            <p className="text-muted">Still have a question? <Link href="/contact" className="link">Ask us directly</Link>.</p>
          </div>
        </div>
      </section>
      <ContactCta />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />
    </>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");
