"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]";

/**
 * Scroll reveals and card spotlights for the whole site, in one listener each.
 * Elements already on screen are marked visible *before* html[data-motion] is set,
 * so above-the-fold content never flashes, and without JS nothing is ever hidden.
 */
export function MotionProvider() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const prepare = (el: Element) => {
      if (!(el instanceof HTMLElement) || el.dataset.revealReady) return;
      el.dataset.revealReady = "1";
      if (el.dataset.reveal === "stagger") {
        Array.from(el.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(Math.min(i, 10))));
      }
      const r = el.getBoundingClientRect();
      if (reduced || (r.top < window.innerHeight && r.bottom > 0)) el.classList.add("is-in");
      else io.observe(el);
    };

    const scan = (node: ParentNode) => {
      if (node instanceof Element && node.matches(SELECTOR)) prepare(node);
      node.querySelectorAll(SELECTOR).forEach(prepare);
    };

    scan(document);
    root.dataset.motion = "on";

    // Client-side navigations mount new content; pick it up as it arrives.
    const mo = new MutationObserver((records) => {
      for (const rec of records) rec.addedNodes.forEach((n) => n instanceof Element && scan(n));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Pointer-following glow for .spotlight elements (one delegated listener).
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = (e.target as Element | null)?.closest?.(".spotlight") as HTMLElement | null;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      delete root.dataset.motion;
    };
  }, []);

  return null;
}
