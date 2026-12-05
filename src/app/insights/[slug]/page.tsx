import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { ContactCta } from "@/components/ui/cta";
import { JsonLd } from "@/components/ui/json-ld";
import { getInsight, insights, readingMinutes } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const i = getInsight((await params).slug);
  return i ? pageMetadata(i.title, i.summary, `/insights/${i.slug}`) : {};
}

export default async function InsightPage({ params }: Props) {
  const i = getInsight((await params).slug);
  if (!i) notFound();
  const others = insights.filter((o) => o.slug !== i.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="relative overflow-hidden">
          <div aria-hidden className="aurora" />
          <div className="hero-in shell relative max-w-4xl py-16 md:py-24">
            <Link href="/insights" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-cyan">
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" /> All insights
            </Link>
            <h1 className="mt-6">{i.title}</h1>
            <p className="mt-6 text-lg text-muted">{i.summary}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="font-mono uppercase tracking-[.2em] text-cyan">{i.category}</span>
              <span className="inline-flex items-center gap-1.5"><Clock aria-hidden className="size-4" />{readingMinutes(i)} min read</span>
              {i.published && <time dateTime={i.published}>{new Date(i.published).toLocaleDateString("en-NG", { dateStyle: "long" })}</time>}
            </p>
          </div>
        </header>
        <div className="section">
          <div className="shell max-w-3xl space-y-10 text-lg leading-relaxed">
            {i.body.map((s, n) => (
              <section key={n} data-reveal>
                {s.heading && <h2 className="mb-4 text-2xl!">{s.heading}</h2>}
                <div className="space-y-4 text-muted">
                  {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((l) => (
                      <li key={l} className="flex gap-3 text-muted">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-cyan" />{l}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      <section className="section">
        <div className="shell">
          <h2 className="mb-10">Keep reading</h2>
          <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/insights/${o.slug}`} className="card spotlight group flex h-full flex-col p-6">
                  <span className="font-mono text-xs uppercase tracking-[.2em] text-cyan">{o.category}</span>
                  <h3 className="mt-3 flex-1 transition-colors group-hover:text-cyan">{o.title}</h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-cyan">Read <ArrowRight aria-hidden className="arrow size-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: i.title,
        description: i.summary,
        url: `${site.url}/insights/${i.slug}`,
        ...(i.published && { datePublished: i.published }),
        author: { "@id": `${site.url}/#organization` },
        publisher: { "@id": `${site.url}/#organization` },
      }} />
    </>
  );
}
