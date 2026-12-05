import Image from "next/image";
import { Quote } from "lucide-react";
import { Section } from "@/components/ui/section";
import { clients, stats, team, testimonials } from "@/content/proof";

/** Each block renders nothing until real entries are added to src/content/proof.ts. */

export function StatsBand() {
  if (stats.length === 0) return null;
  return (
    <section className="border-y border-line bg-panel/40">
      <dl data-reveal="stagger" className="shell grid grid-cols-2 gap-y-10 py-12 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col px-4 text-center">
            <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
            <dd className="font-display text-4xl font-semibold text-gradient md:text-5xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ClientStrip() {
  if (clients.length === 0) return null;
  return (
    <section className="section" aria-labelledby="clients">
      <div className="shell">
        <h2 id="clients" className="text-center text-base! font-normal text-muted">Organisations we have worked with</h2>
        <ul data-reveal="stagger" className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {clients.map((c) => (
            <li key={c.name} className="opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0">
              {c.logo ? <Image src={c.logo} alt={c.name} width={c.width ?? 140} height={c.height ?? 40} className="h-10 w-auto" /> : <span className="font-display text-lg">{c.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section eyebrow="Client voices" title="What clients say about working with us">
      <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.name} className="card spotlight flex flex-col p-7">
            <Quote aria-hidden className="size-7 text-cyan" />
            <blockquote className="mt-4 flex-1 text-lg">{t.quote}</blockquote>
            <p className="mt-6 border-t border-line pt-4 text-sm">
              <span className="block font-semibold">{t.name}</span>
              <span className="text-muted">{t.role}, {t.organisation}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Team() {
  if (team.length === 0) return null;
  return (
    <Section eyebrow="People" title="The team behind the work">
      <ul data-reveal="stagger" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => (
          <li key={m.name} className="card spotlight overflow-hidden">
            {m.photo && <Image src={m.photo} alt="" width={400} height={400} className="aspect-square w-full object-cover" />}
            <div className="p-5">
              <h3>{m.name}</h3>
              <p className="text-sm text-cyan">{m.role}</p>
              {m.bio && <p className="mt-3 text-sm text-muted">{m.bio}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
