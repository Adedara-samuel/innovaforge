export function PageHero({ title, lead, children }: { title: string; lead: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden">
      <div aria-hidden className="aurora" />
      <div aria-hidden className="blueprint blueprint-pan absolute inset-0" />
      <div className="hero-in shell relative py-16 md:py-24">
        <h1 className="max-w-4xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}
