import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => projects.find((p) => p.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const p = find((await params).slug);
  return p ? pageMetadata(p.name, p.overview, `/work/${p.slug}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero title={p.name} lead={p.overview} />
      <Section title="Problem"><p className="max-w-2xl text-muted">{p.problem}</p></Section>
      <Section title="Solution delivered">
        <p className="max-w-2xl text-muted">{p.solution}</p>
        <p className="mt-6">Industry: {p.industry}</p>
        <p>Technologies: {p.technologies.join(", ")}</p>
      </Section>
      {p.images.length > 0 && (
        <Section title="Screens">
          <div className="grid gap-6 md:grid-cols-2">
            {p.images.map((img) => <Image key={img.src} {...img} alt={img.alt} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full rounded-lg border border-line" />)}
          </div>
        </Section>
      )}
      {p.outcomes && p.outcomes.length > 0 && (
        <Section title="Outcomes"><ul className="list-disc pl-5 text-muted">{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul></Section>
      )}
      <ContactCta />
    </>
  );
}
