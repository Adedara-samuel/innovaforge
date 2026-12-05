import { technology } from "@/content/technology";

export function TechMatrix() {
  return (
    <dl data-reveal="stagger" className="border-t border-line">
      {technology.map((t) => (
        <div key={t.group} className="group grid gap-3 border-b border-line py-5 transition-colors hover:bg-panel/40 md:grid-cols-[16rem_1fr] md:items-center md:px-3">
          <dt>
            <span className="font-display font-semibold transition-colors group-hover:text-cyan">{t.group}</span>
            <span className="block text-sm text-muted">{t.use}</span>
          </dt>
          <dd className="flex flex-wrap gap-2">
            {t.items.map((i) => (
              <span key={i} className="rounded-md border border-line bg-panel px-3 py-1.5 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan">{i}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
