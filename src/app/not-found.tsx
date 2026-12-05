import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";

export default function NotFound() {
  return (
    <PageHero title="Page not found" lead="The address may be mistyped, or the page may have moved.">
      <Link href="/" className="btn btn-primary">Go to the home page</Link>
      <Link href="/services" className="btn btn-secondary">View services</Link>
    </PageHero>
  );
}
