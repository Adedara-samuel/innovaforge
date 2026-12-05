/**
 * Track record. Every section that reads from this file stays hidden while its
 * list is empty, so the site never shows a placeholder or an invented claim.
 *
 * Add only facts you can stand behind:
 * - `founded`: the year the company actually started trading.
 * - `stats`: figures you can evidence (e.g. from invoices or project records).
 * - `clients`: organisations that have agreed to be named. Logos go in /public/clients/.
 * - `testimonials`: real quotes, approved in writing by the person quoted.
 * - `team`: people who work here and agreed to appear. Photos go in /public/team/.
 */

export const founded: number | null = null;

export const stats: { value: string; label: string }[] = [
  // { value: "40+", label: "Systems delivered" },
];

export type Logo = { src: string; width: number; height: number };

export const partners: { name: string; url: string; description: string; logo?: Logo }[] = [
  {
    name: "Sapok Tech",
    url: "https://sapoktech.xyz",
    description: "InnovaForge works in partnership with Sapok Tech, a technology company focused on building solutions and empowering futures.",
    logo: { src: "/partners/sapok-tech-logo.png", width: 1640, height: 560 },
  },
];

export const clients: { name: string; url?: string; logo?: Logo }[] = [
  { name: "Dmarvel Technology", logo: { src: "/clients/dmarvel-technology.png", width: 562, height: 299 } },
];

export const testimonials: { quote: string; name: string; role: string; organisation: string }[] = [
  // { quote: "…", name: "Full Name", role: "Head of IT", organisation: "Organisation" },
];

export const team: { name: string; role: string; bio?: string; photo?: string }[] = [
  // { name: "Full Name", role: "Managing Director", bio: "…", photo: "/team/name.jpg" },
];

/** "Since 2021" style label, or null when the founding year is not set. */
export const sinceLabel = founded ? `Since ${founded}` : null;
