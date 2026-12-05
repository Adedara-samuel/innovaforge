export function Section({ id, title, lead, eyebrow, children }: { id?: string; title: string; lead?: string; eyebrow?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="shell">
        <div data-reveal className="mb-12 grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div>
            {eyebrow && <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-cyan">{eyebrow}</p>}
            <h2 className="max-w-xl">{title}</h2>
          </div>
          {lead && <p className="max-w-xl text-muted">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
