import Link from "next/link";
import { ArrowUpRight, Cloud, Code2, FlaskConical, GraduationCap, HeartPulse, Network, Route, ShieldCheck } from "lucide-react";
import { services } from "@/content/services";

const icons = [Code2, Cloud, Network, HeartPulse, Route, ShieldCheck, GraduationCap, FlaskConical];

export function ServiceGrid() {
  return (
    <ul data-reveal="stagger" className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => {
        const Icon = icons[i];
        return (
          <li key={s.slug} className="bg-ink">
            <Link href={`/services/${s.slug}`} className="spotlight group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-panel">
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-lg border border-line bg-panel transition-[transform,border-color] duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-cyan/60">
                  <Icon aria-hidden className="size-5 text-cyan" strokeWidth={1.6} />
                </span>
                <ArrowUpRight aria-hidden className="size-5 text-muted opacity-0 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan group-hover:opacity-100" />
              </div>
              <h3 className="mt-6 transition-colors group-hover:text-cyan">{s.name}</h3>
              <p className="mt-3 text-sm text-muted">{s.summary}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
