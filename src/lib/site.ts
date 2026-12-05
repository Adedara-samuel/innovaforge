/** Company facts. Anything unverified stays empty until set through environment variables. */
export const site = {
  name: "InnovaForge Technologies Limited",
  shortName: "InnovaForge",
  motto: "Transforming Ideas into Digital Realities.",
  description:
    "Nigerian technology and digital transformation company engineering software, enterprise systems, cloud infrastructure and integrations.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://innovaforgetechnologies.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",
  country: "Nigeria",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Our Work" },
  { href: "/insights", label: "Insights" },
  { href: "/technology", label: "Technology" },
  { href: "/academy", label: "IT Academy" },
  { href: "/contact", label: "Contact" },
] as const;

/** Pages linked from the footer but not the main navigation. */
export const secondaryNav = [
  { href: "/faq", label: "FAQ" },
  { href: "/careers", label: "Careers" },
] as const;
