import Link from "next/link";
import { DetailList } from "@/components/sections/detail-list";
import { ContactCta } from "@/components/ui/cta";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("IT Academy", "Project-based technology training, corporate programmes, mentorship and internships, on-site and virtual.", "/academy");

const tracks = [
  { name: "Backend development", topics: "Node.js, NestJS, Java, Spring Boot, REST APIs", project: "A documented, tested API with authentication" },
  { name: "Frontend development", topics: "TypeScript, React, Next.js, accessibility", project: "A responsive application connected to a live API" },
  { name: "Cloud and DevOps", topics: "Linux, Docker, CI/CD, Terraform, cloud services", project: "An automated pipeline deploying a containerised service" },
  { name: "Database management", topics: "PostgreSQL, MySQL, SQL Server, modelling, recovery", project: "A designed, tuned and restorable database" },
  { name: "QA and automation", topics: "Test design, Cypress, Selenium, JUnit, API testing", project: "An automated test suite running in a pipeline" },
  { name: "Software engineering", topics: "Programming foundations, Git, design, Agile/Scrum", project: "A team product delivered in iterations" },
];

const formats = [
  { title: "Project-based learning", detail: "Each track is organised around building and reviewing working software." },
  { title: "Corporate training", detail: "Content and schedule shaped around your team's stack and goals." },
  { title: "Mentorship", detail: "Guidance and code review from practising engineers." },
  { title: "Internship programmes", detail: "Supervised experience on practical work. Availability varies; enquire for openings." },
  { title: "On-site learning", detail: "Instructor-led sessions in person, by arrangement." },
  { title: "Virtual learning", detail: "Live remote sessions for individuals and distributed teams." },
];

export default function Academy() {
  return (
    <>
      <PageHero title="IT Academy" lead="Training for people who want to build, ship and operate software, and for organisations developing their teams.">
        <Link href="/contact?service=it-academy" className="btn btn-primary">Enquire about training</Link>
      </PageHero>
      <Section title="Learning tracks" lead="Programme dates, duration and fees are confirmed on enquiry.">
        <ul data-reveal="stagger" className="grid gap-6 md:grid-cols-2">
          {tracks.map((t) => (
            <li key={t.name} className="card spotlight p-7">
              <h3>{t.name}</h3>
              <p className="mt-2 text-muted">{t.topics}</p>
              <p className="mt-4 border-t border-line pt-4 text-sm"><span className="text-cyan">You build:</span> {t.project}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="How you can learn"><DetailList items={formats} /></Section>
      <ContactCta title="Find the right programme" text="Tell us your experience level, goals and preferred format." label="Enquire about training" href="/contact?service=it-academy" />
    </>
  );
}
