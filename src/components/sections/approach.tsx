import { approach } from "@/content/company";

export function Approach() {
  return (
    <ol data-reveal="stagger" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {approach.map((step, i) => (
        <li key={step.title} className="card spotlight group p-6">
          <div className="flex items-center gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-cyan/50 font-mono text-sm text-cyan transition-colors duration-300 group-hover:bg-cyan group-hover:text-on-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span aria-hidden className="h-px flex-1 origin-left scale-x-50 bg-gradient-to-r from-cyan/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
          </div>
          <h3 className="mt-5">{step.title}</h3>
          <p className="mt-2 text-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
