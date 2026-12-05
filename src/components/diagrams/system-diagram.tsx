/** Signature visual: a layered system with data moving between layers. Pure SVG, no client JS. */
const layers = [
  { y: 20, name: "Experience", nodes: ["Web", "Mobile", "Portals"], tone: "var(--color-cyan)" },
  { y: 150, name: "Services", nodes: ["API gateway", "Business logic", "Integration"], tone: "var(--color-blue)" },
  { y: 280, name: "Data", nodes: ["Transactional", "Documents", "Analytics"], tone: "var(--color-violet)" },
  { y: 410, name: "Infrastructure", nodes: ["Cloud", "CI/CD", "Monitoring"], tone: "#7f92bd" },
];
const xs = [18, 195, 372];

export function SystemDiagram() {
  return (
    <figure>
      <svg viewBox="0 0 540 510" role="img" aria-labelledby="sys-title" className="h-auto w-full">
        <title id="sys-title">Layered system architecture: experience, services, data and infrastructure connected by data flows</title>
        {layers.slice(0, -1).map((l) =>
          xs.map((x, i) => (
            <g key={`${l.name}-${x}`} fill="none">
              <path d={`M${x + 75} ${l.y + 82}V${l.y + 130}`} stroke="var(--color-line)" strokeWidth="1.5" />
              <path d={`M${x + 75} ${l.y + 82}C${x + 75} ${l.y + 110} ${xs[(i + 1) % 3] + 75} ${l.y + 102} ${xs[(i + 1) % 3] + 75} ${l.y + 130}`} stroke={l.tone} strokeOpacity=".65" strokeWidth="1.5" className="flow" />
            </g>
          )),
        )}
        {layers.map((l, li) => (
          <g key={l.name}>
            <rect x="1" y={l.y - 19} width="538" height="101" rx="8" fill="var(--color-panel)" fillOpacity=".7" stroke="var(--color-line)" />
            <text x="18" y={l.y + 4} fill="var(--color-muted)" fontSize="14">{l.name}</text>
            {l.nodes.map((n, i) => (
              <g key={n}>
                <rect x={xs[i]} y={l.y + 20} width="150" height="46" rx="5" fill="var(--color-raised)" />
                {/* A soft highlight travels through the layers, top to bottom. */}
                <rect x={xs[i]} y={l.y + 20} width="150" height="46" rx="5" fill="none" stroke={l.tone} strokeWidth="1.5"
                  className="node-glow" style={{ animationDelay: `${li * 0.9 + i * 0.3}s` }} />
                <rect x={xs[i]} y={l.y + 20} width="3" height="46" fill={l.tone} />
                <text x={xs[i] + 77} y={l.y + 48} textAnchor="middle" fill="var(--color-text)" fontSize="14">{n}</text>
              </g>
            ))}
          </g>
        ))}
      </svg>
      <figcaption className="sr-only">An illustrative reference architecture, not a specific client system.</figcaption>
    </figure>
  );
}
