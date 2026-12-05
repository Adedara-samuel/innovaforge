import Link from "next/link";
import { site } from "@/lib/site";

/** Shows only configured details, so nothing invented or "TBC" reaches visitors. */
export function ContactDetails() {
  return (
    <address className="space-y-2 not-italic text-muted">
      {site.email && <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>}
      {site.phone && <p><a className="link" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>}
      <p>{site.address || site.country}</p>
      <p><Link className="link" href="/contact">Send an enquiry</Link></p>
    </address>
  );
}
