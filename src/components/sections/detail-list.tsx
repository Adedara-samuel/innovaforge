export function DetailList({ items }: { items: { title: string; detail: string }[] }) {
  return (
    <ul data-reveal="stagger" className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((r) => (
        <li key={r.title} className="group relative border-t border-line py-6">
          <span aria-hidden className="absolute -top-px left-0 h-px w-0 bg-cyan transition-[width] duration-500 group-hover:w-full" />
          <h3 className="transition-colors group-hover:text-cyan">{r.title}</h3>
          <p className="mt-2 text-muted">{r.detail}</p>
        </li>
      ))}
    </ul>
  );
}
