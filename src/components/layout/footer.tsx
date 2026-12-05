import Link from "next/link";
import { services } from "@/content/services";
import { nav, secondaryNav, site } from "@/lib/site";
import { partners } from "@/content/proof";
import { Logo } from "@/components/ui/logo";
import { ContactDetails } from "@/components/layout/contact-details";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div data-reveal="stagger" className="shell grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_.7fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-muted">{site.motto}</p>
        </div>
        <nav aria-label="Services">
          <h2 className="text-base!">Services</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {services.map((s) => <li key={s.slug}><Link className="hover:text-cyan" href={`/services/${s.slug}`}>{s.short}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-base!">Company</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {[...nav.filter((n) => n.href !== "/services" && n.href !== "/"), ...secondaryNav].map((n) => <li key={n.href}><Link className="hover:text-cyan" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="text-base!">Contact</h2>
          <div className="mt-4 text-sm"><ContactDetails /></div>
        </div>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        {partners.map((p) => (
          <p key={p.name}>In partnership with <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">{p.name}</a></p>
        ))}
        <Link href="/privacy" className="hover:text-cyan">Privacy notice</Link>
      </div>
    </footer>
  );
}
