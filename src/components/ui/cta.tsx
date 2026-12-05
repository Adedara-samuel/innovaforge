import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ContactCta({
  title = "Bring us the problem. We will help you engineer the answer.",
  text = "Tell us what you are trying to change, what exists today and when it matters.",
  label = "Let's Talk",
  href = "/contact",
}: { title?: string; text?: string; label?: string; href?: string }) {
  return (
    <section className="section relative overflow-hidden bg-panel">
      <div aria-hidden className="aurora opacity-40" />
      <div data-reveal className="shell relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="max-w-2xl">{title}</h2>
          <p className="mt-4 max-w-xl text-muted">{text}</p>
        </div>
        <Link href={href} className="btn btn-primary shrink-0 self-start lg:self-auto">
          {label} <ArrowRight aria-hidden className="arrow size-4" />
        </Link>
      </div>
    </section>
  );
}
