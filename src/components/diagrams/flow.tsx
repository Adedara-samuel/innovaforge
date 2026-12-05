export function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol aria-label={label} data-reveal="stagger" className="relative space-y-3">
      <span aria-hidden className="absolute bottom-5 left-[7px] top-5 w-px bg-gradient-to-b from-cyan/70 via-line to-violet/60" />
      {steps.map((s) => (
        <li key={s} className="group relative flex items-center gap-4">
          <span aria-hidden className="z-10 size-[15px] rounded-sm border-2 border-cyan bg-ink transition-transform duration-300 group-hover:rotate-45 group-hover:bg-cyan" />
          <span className="flex-1 rounded-lg border border-line bg-panel px-4 py-2 text-sm transition duration-300 group-hover:translate-x-1 group-hover:border-edge">{s}</span>
        </li>
      ))}
    </ol>
  );
}
