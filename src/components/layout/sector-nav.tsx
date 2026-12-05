"use client";

import { useEffect, useRef, useState } from "react";

type Item = { slug: string; name: string };

/** Sticky in-page navigation with a hidden scrollbar and a highlight that follows the section being read. */
export function SectorNav({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(items[0]?.slug);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  // Keep the highlighted link in view on narrow screens.
  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    const box = list.current;
    if (!link || !box) return;
    box.scrollTo({ left: link.offsetLeft - box.clientWidth / 2 + link.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className="sticky top-16 z-30 border-y border-line bg-ink/80 backdrop-blur-xl">
      <div className="shell">
        <ul ref={list} className="no-scrollbar fade-x flex gap-1 overflow-x-auto py-2.5 text-sm whitespace-nowrap">
          {items.map((i, n) => (
            <li key={i.slug} data-slug={i.slug} className={n === 0 ? "ml-auto" : n === items.length - 1 ? "mr-auto" : undefined}>
              <a
                href={`#${i.slug}`}
                aria-current={active === i.slug ? "location" : undefined}
                className="block rounded-full border border-transparent px-4 py-1.5 text-muted transition-colors duration-300 hover:bg-panel hover:text-text aria-[current=location]:border-cyan/40 aria-[current=location]:bg-panel aria-[current=location]:text-cyan"
              >
                {i.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
