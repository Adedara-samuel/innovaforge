import { ContactForm } from "@/components/forms/contact-form";
import { ContactDetails } from "@/components/layout/contact-details";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contact", "Discuss a software, cloud, integration, consulting or training requirement with InnovaForge.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHero title="Let's discuss your project" lead="Share what you are trying to achieve. A rough outline is enough to start." />
      <section className="section">
        <div data-reveal className="shell grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <ContactForm />
          <aside className="space-y-10">
            <div>
              <h2 className="text-2xl!">What happens next</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-muted">
                <li>We read your enquiry and reply with any questions.</li>
                <li>We hold a discovery conversation about goals and constraints.</li>
                <li>We propose an approach, scope and next step.</li>
              </ol>
            </div>
            <div>
              <h2 className="text-2xl!">Company details</h2>
              <div className="mt-4"><ContactDetails /></div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
