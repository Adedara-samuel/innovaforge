import Link from "next/link";
import { BookOpen, Code2, GitPullRequest, Users } from "lucide-react";
import { DetailList } from "@/components/sections/detail-list";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Careers", "Engineering careers at InnovaForge: how we work, what we look for and how we hire.", "/careers");

const practices = [
  { icon: GitPullRequest, title: "Every change is reviewed", text: "Pull requests, automated tests and a second pair of eyes on everything that reaches production." },
  { icon: BookOpen, title: "Time to learn", text: "Engineers teach in our IT Academy and learn from each other. Explaining something is the fastest way to master it." },
  { icon: Users, title: "Close to the users", text: "You will meet the people who use what you build, in workshops, demonstrations and on-site visits." },
  { icon: Code2, title: "The whole stack", text: "Application, infrastructure, integration and testing are handled by one team, so you see how systems really fit together." },
];

const roles = [
  { title: "Software engineers", detail: "Backend (Node.js, NestJS, Java, Spring Boot) and frontend (TypeScript, React, Next.js), with an interest in the other side." },
  { title: "Cloud and DevOps engineers", detail: "Linux, containers, CI/CD and infrastructure as code with Terraform or Ansible." },
  { title: "QA and automation engineers", detail: "Test design, Cypress or Selenium, API testing and a habit of asking what could go wrong." },
  { title: "Integration specialists", detail: "REST APIs and messaging, ideally with HL7 or FHIR experience in healthcare." },
  { title: "Business analysts and consultants", detail: "People who can map a process, find the real requirement and write it down clearly." },
  { title: "Interns and graduates", detail: "Supervised, practical experience, often through our IT Academy programmes." },
];

const hiring = [
  { title: "Introduce yourself", detail: "Send a short note about what you have built and what you want to work on next, with a CV or portfolio link." },
  { title: "Conversation", detail: "A relaxed call about your experience, how you work and what you are looking for." },
  { title: "Practical exercise", detail: "A realistic, time-boxed task related to the role. We do not set puzzles unrelated to the job." },
  { title: "Meet the team", detail: "Talk through your exercise with the engineers you would work with, and ask them anything." },
];

export default function Careers() {
  return (
    <>
      <PageHero title="Build systems people depend on" lead="We are always interested in hearing from careful, curious engineers, analysts and testers who want their work to hold up in daily use.">
        <Link href="/contact" className="btn btn-primary">Introduce yourself</Link>
      </PageHero>
      <Section title="How we work" lead="Engineering discipline is the job, not a slogan on the wall.">
        <ul data-reveal="stagger" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {practices.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card spotlight p-6">
              <Icon aria-hidden className="size-6 text-cyan" strokeWidth={1.6} />
              <h3 className="mt-5">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="People we look for" lead="Open positions change with our project load. If your skills fit one of these areas, we would like to hear from you.">
        <DetailList items={roles} />
      </Section>
      <Section title="How we hire">
        <ol data-reveal="stagger" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hiring.map((h, i) => (
            <li key={h.title} className="border-t-2 border-cyan pt-5">
              <p className="font-mono text-sm text-cyan">Step {i + 1}</p>
              <h3 className="mt-2">{h.title}</h3>
              <p className="mt-2 text-muted">{h.detail}</p>
            </li>
          ))}
        </ol>
      </Section>
      <ContactCta title="Think you would fit?" text="Tell us what you have built and what you want to learn next. Choose “Something else” as the service on the form." label="Introduce yourself" />
    </>
  );
}
