import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";
import { Section } from "@/components/ui/section";
import { clients, partners, stats, team, testimonials } from "@/content/proof";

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

/** Partners and clients together. Hidden when both lists are empty. */
export function Partnerships() {
  if (partners.length === 0 && clients.length === 0) return null;
  return (
    <Section eyebrow="Partners and clients" title="Trusted by the organisations we work with" lead="We build long-term relationships with partners and clients who rely on dependable technology.">
      <div className="grid gap-6 lg:grid-cols-2">
        {partners.map((p) => (
          <a key={p.name} data-reveal href={p.url} target="_blank" rel="noopener noreferrer" className="card spotlight group flex flex-col overflow-hidden">
            {p.logo && (
              <div className="grid place-items-center bg-[#050b1f] px-8 py-10">
                <Image src={p.logo.src} alt={`${p.name} logo`} width={p.logo.width} height={p.logo.height} className="h-24 w-auto transition-transform duration-500 group-hover:scale-105" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-7">
              <p className="font-mono text-xs uppercase tracking-[.2em] text-cyan">Partner</p>
              <h3 className="mt-2 text-2xl">{p.name}</h3>
              <p className="mt-3 flex-1 text-muted">{p.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm text-cyan">
                {new URL(p.url).host} <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        ))}
        {clients.length > 0 && (
          <div data-reveal className="card spotlight flex flex-col p-7">
            <p className="font-mono text-xs uppercase tracking-[.2em] text-cyan">Happy clients</p>
            <ul className="mt-6 grid flex-1 gap-4 sm:grid-cols-2">
              {clients.map((c) => (
                <li key={c.name} className="grid place-items-center rounded-lg border border-line bg-ink/60 p-6 transition-colors duration-300 hover:border-edge">
                  {c.logo ? (
                    <Image src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} className="h-20 w-auto opacity-85 transition-opacity duration-300 hover:opacity-100" />
                  ) : (
                    <span className="font-display text-lg">{c.name}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">{clients.map((c) => c.name).join(", ")}</p>
          </div>
        )}
      </div>
    </Section>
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
