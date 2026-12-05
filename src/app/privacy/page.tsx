import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Privacy Notice", "How InnovaForge handles information sent through this website.", "/privacy");

const parts = [
  ["What we collect", "The details you enter in the enquiry form: name, organisation, email, phone number, service of interest, engagement type, optional budget and project description. The server also uses your IP address briefly to limit abuse."],
  ["Why we use it", "To respond to your enquiry and discuss the work you described. We do not sell this information."],
  ["Who processes it", "Our website host and email delivery provider process the information in order to run the site and deliver your message. They may process it outside Nigeria."],
  ["Cookies and tracking", "This website sets no advertising or analytics cookies."],
  ["Your rights", "Under the Nigeria Data Protection Act 2023 you may ask to see, correct or delete your personal data, or object to its use. Contact us through the enquiry form or the company details on this site."],
];

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy notice" lead="How information sent through this website is handled." />
      <div className="section">
        <div className="shell max-w-3xl space-y-10">
          {parts.map(([h, p]) => <section key={h}><h2 className="text-2xl!">{h}</h2><p className="mt-3 text-muted">{p}</p></section>)}
        </div>
      </div>
    </>
  );
}
