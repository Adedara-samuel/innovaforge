"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

type Item = { slug: string; short: string; summary: string };

/** Nav link with an underline that grows from the centre on hover and stays for the active page. */
const linkClass = (isActive: boolean) =>
  `relative px-3 py-2 transition-colors hover:text-text after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-center after:rounded-full after:bg-cyan after:transition-transform after:duration-300 hover:after:scale-x-100 ${
    isActive ? "text-text after:scale-x-100" : "text-muted after:scale-x-0"
  }`;

export function Header({ services }: { services: Item[] }) {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const megaRoot = useRef<HTMLLIElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => { setMega(false); dialog.current?.close(); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMega(false); trigger.current?.focus(); }
    };
    const onPointer = (e: PointerEvent) => {
      if (!megaRoot.current?.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [mega]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || mega ? "border-line bg-ink/80 shadow-lg shadow-black/20 backdrop-blur-xl" : "border-transparent bg-ink"
      }`}
    >
      <span aria-hidden className="scroll-progress absolute inset-x-0 bottom-[-1px] h-px bg-gradient-to-r from-cyan via-violet to-cyan" />
      <div className={`shell flex items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? "h-16" : "h-18"}`}>
        <Link href="/" onClick={close} ><Logo /><span className="sr-only">, home</span></Link>
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1 text-[.92rem]">
            {nav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} ref={megaRoot} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMega(false); }}>
                  <button ref={trigger} type="button" aria-expanded={mega} aria-controls="mega" onClick={() => setMega((v) => !v)}
                    className={`${linkClass(active(item.href))} flex cursor-pointer items-center gap-1`}>
                    Services <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                  </button>
                  <div id="mega" hidden={!mega} className="menu-in absolute inset-x-0 top-full border-b border-line bg-panel/95 shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="shell py-8">
                      <ul className="grid grid-cols-4 gap-x-6 gap-y-2">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}`} onClick={close} className="group block h-full rounded-lg p-3 transition-colors hover:bg-raised">
                              <span className="block font-medium text-text transition-colors group-hover:text-cyan">{s.short}</span>
                              <span className="mt-1 block text-sm leading-snug text-muted">{s.summary}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href="/services" onClick={close} className="link mt-5 inline-block px-3">View all services</Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}
                    className={`${linkClass(active(item.href))} block`}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact" onClick={close} className="btn btn-primary hidden sm:inline-flex">Let&apos;s Talk</Link>
          <button type="button" className="grid size-11 cursor-pointer place-items-center rounded border border-line xl:hidden" aria-label="Open menu" onClick={() => dialog.current?.showModal()}>
            <Menu aria-hidden />
          </button>
        </div>
      </div>

      <dialog ref={dialog} aria-label="Menu" className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-y-auto bg-panel p-5 text-text backdrop:bg-black/70">
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" className="grid size-11 cursor-pointer place-items-center rounded border border-line" aria-label="Close menu" onClick={close}>
            <X aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-6">
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href}>
                {item.href === "/services" ? (
                  <details>
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-lg">
                      Services <ChevronDown aria-hidden className="size-5" />
                    </summary>
                    <ul className="pb-3 pl-3 text-muted">
                      <li><Link href="/services" onClick={close} className="block py-2.5">All services</Link></li>
                      {services.map((s) => (
                        <li key={s.slug}><Link href={`/services/${s.slug}`} onClick={close} className="block py-2.5">{s.short}</Link></li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined} className="block py-3.5 text-lg aria-[current=page]:text-cyan">{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/contact" onClick={close} className="btn btn-primary mt-6 w-full">Let&apos;s Talk</Link>
      </dialog>
    </header>
  );
}
