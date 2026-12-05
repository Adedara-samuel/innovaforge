/**
 * Insights: practical guides that show how InnovaForge thinks.
 * Articles carry no publication date on purpose; add `published` (ISO date)
 * when you publish a new one so readers can see it is current.
 */
export type InsightSection = { heading?: string; paragraphs: string[]; list?: string[] };

export type Insight = {
  slug: string;
  title: string;
  summary: string;
  category: "Healthcare" | "Engineering" | "Cloud" | "Strategy" | "Security";
  published?: string;
  body: InsightSection[];
};

export const insights: Insight[] = [
  {
    slug: "connecting-hospital-systems-hl7-fhir",
    title: "Connecting hospital systems with HL7 and FHIR: where to start",
    summary: "A practical sequence for linking registration, laboratory, radiology and billing without stopping clinical work.",
    category: "Healthcare",
    body: [
      {
        paragraphs: [
          "Most hospitals do not have one system. They have a registration tool, a laboratory system, an imaging archive, a billing package and a growing set of spreadsheets. Each holds part of the patient's story, and staff carry the rest by re-typing it. Integration is how those parts start to agree with each other.",
          "HL7 and FHIR are the two standards that make this practical. Knowing when each fits saves a great deal of rework.",
        ],
      },
      {
        heading: "HL7 v2 and FHIR do different jobs",
        paragraphs: [
          "HL7 version 2 is the long-established messaging standard. Systems send event messages, such as an ADT message when a patient is admitted, discharged or transferred, an order message when a test is requested, and a result message when the laboratory reports back. Most laboratory and imaging products already speak it.",
          "FHIR is the newer standard. It models healthcare data as resources (Patient, Encounter, Observation, DiagnosticReport and so on) exchanged over ordinary web APIs. It suits mobile apps, patient portals and new services that need to read and write records on demand.",
          "In a real hospital you usually need both: HL7 v2 to talk to existing departmental systems, and FHIR for anything new you build on top.",
        ],
      },
      {
        heading: "Fix patient identity first",
        paragraphs: [
          "Integration fails quietly when the same person exists three times under slightly different names. Before connecting anything, decide which system issues the hospital number, how duplicates are detected, and who is allowed to merge records. A master patient index can come later; a clear rule cannot.",
        ],
      },
      {
        heading: "A sequence that keeps the wards running",
        paragraphs: ["We usually recommend connecting systems in the order that removes the most re-typing for the least clinical risk:"],
        list: [
          "Registration to every downstream system, so demographics are entered once.",
          "Laboratory orders and results, which carry high volume and clear message types.",
          "Radiology orders, reports and links to the imaging archive.",
          "Billing, fed from the clinical events rather than re-entered at the cashier.",
          "A FHIR API for portals, mobile apps and reporting once the core flows are stable.",
        ],
      },
      {
        heading: "Use an interface engine, not point-to-point links",
        paragraphs: [
          "Wiring every system directly to every other system works for two systems and becomes unmanageable at five. An interface engine receives each message once, transforms it, routes it and keeps a log you can search when someone asks why a result did not arrive. That log is often the single most valuable thing an integration project delivers.",
          "Agree on coding early as well: LOINC for laboratory tests, ICD-10 for diagnoses, and a local catalogue for anything the standards do not cover. Mapping codes at the end of a project is slow and error-prone.",
        ],
      },
      {
        heading: "What to measure",
        paragraphs: [
          "Track message failures per day, time from result to clinician, and the number of manual corrections at registration and billing. These numbers show whether integration is reducing work, and they point to the next interface worth building.",
        ],
      },
    ],
  },
  {
    slug: "ndpa-2023-checklist-for-software-projects",
    title: "The Nigeria Data Protection Act 2023: a checklist for software projects",
    summary: "What the NDPA means for teams designing systems that handle personal data, translated into engineering decisions.",
    category: "Security",
    body: [
      {
        paragraphs: [
          "The Nigeria Data Protection Act 2023 replaced the earlier regulation with a full statute and established the Nigeria Data Protection Commission. For anyone building software that stores names, phone numbers, health records or financial details, it turns good practice into obligation.",
          "This is a working checklist for project teams, not legal advice. Your legal adviser should confirm how the Act applies to your organisation.",
        ],
      },
      {
        heading: "Decide before you design",
        paragraphs: ["Several requirements are far cheaper to meet at the design stage than after launch:"],
        list: [
          "Identify the lawful basis for each kind of personal data you collect, such as consent, contract or legal obligation.",
          "Collect only what the purpose needs. Every extra field is data you must protect, disclose and eventually delete.",
          "Set retention periods per record type and build the deletion job, not just the policy.",
          "Carry out a data protection impact assessment where processing is likely to pose a high risk, for example with health or financial data at scale.",
        ],
      },
      {
        heading: "Build the rights into the product",
        paragraphs: [
          "People have the right to access, correct and delete their data, to object to processing and, in some cases, to receive it in a portable format. If answering those requests means an engineer running database queries by hand, you will struggle to respond on time. Admin screens for search, export, correction and deletion are worth building early.",
        ],
      },
      {
        heading: "Security the Act expects",
        list: [
          "Encryption in transit everywhere and at rest for sensitive data.",
          "Role-based access with the least privilege each job needs, reviewed regularly.",
          "Audit logs showing who viewed or changed personal records.",
          "Tested backups and a documented recovery procedure.",
          "Dependency and vulnerability scanning in the delivery pipeline.",
        ],
        paragraphs: ["The Act requires appropriate technical and organisational measures. In practice that means:"],
      },
      {
        heading: "Plan for breaches and transfers",
        paragraphs: [
          "Where a breach is likely to put people's rights at risk, the Act requires notifying the Commission within 72 hours of becoming aware of it, and informing affected people where the risk is high. That is only achievable with monitoring that detects incidents and a runbook that says who does what.",
          "If your hosting, email or analytics providers process data outside Nigeria, check that the transfer rests on a basis the Act recognises and that your contracts with those providers reflect it.",
        ],
      },
      {
        heading: "Know whether you are of major importance",
        paragraphs: [
          "Organisations designated as data controllers or processors of major importance have extra duties, including registration with the Commission and appointing a data protection officer. Check the Commission's current guidance on the thresholds, because they determine how much formal compliance work you need.",
        ],
      },
    ],
  },
  {
    slug: "modernising-legacy-systems-without-a-rewrite",
    title: "Modernising a legacy system without a big-bang rewrite",
    summary: "Why full rewrites stall, and how to replace an ageing system piece by piece while the business keeps running.",
    category: "Engineering",
    body: [
      {
        paragraphs: [
          "Every organisation eventually owns a system that works but that nobody wants to touch. The tempting answer is to start again from scratch. The usual result is two systems: the old one, still running the business, and the new one, eighteen months late and still missing the rules nobody wrote down.",
        ],
      },
      {
        heading: "Why rewrites stall",
        paragraphs: [
          "An old system encodes years of decisions about edge cases, regulations and customer exceptions. Most of them live in the code rather than in documents. A rewrite has to rediscover all of them before it can replace anything, and it delivers no value until the very end.",
        ],
      },
      {
        heading: "Replace it one capability at a time",
        paragraphs: [
          "The alternative is often called the strangler pattern. You place a routing layer in front of the old system, then move one capability at a time to new components. Each move is small enough to test, release and roll back. The old system shrinks until it can be switched off.",
        ],
        list: [
          "Map the system by business capability: customers, orders, invoicing, reporting.",
          "Choose a first slice that is valuable but low-risk, often reporting or a read-only API.",
          "Put an API or gateway in front so callers do not care which system answers.",
          "Synchronise data in one direction at a time, and make it clear which system is the source of truth for each record.",
          "Retire old code paths as soon as the new ones are proven. Parallel running has a cost.",
        ],
      },
      {
        heading: "Make the old system safer first",
        paragraphs: [
          "Before moving anything, add what was missing: version control if the code is not already in it, automated backups, basic monitoring and a handful of tests around the most critical flows. These steps reduce risk immediately and make every later change safer.",
        ],
      },
      {
        heading: "Signs it is working",
        paragraphs: [
          "Releases get smaller and more frequent, incidents caused by changes fall, and fewer people say \"only one person understands that part\". If those signs do not appear within the first few slices, revisit the plan before going further.",
        ],
      },
    ],
  },
  {
    slug: "what-a-delivery-pipeline-gives-a-small-team",
    title: "What a proper delivery pipeline gives a small team",
    summary: "CI/CD is not only for large companies. For a team of three it may matter even more.",
    category: "Cloud",
    body: [
      {
        paragraphs: [
          "In many small teams, releasing software means one person connecting to a server, pulling the latest code and hoping. It works until that person is on leave, or until a release breaks something at 6pm on a Friday. A delivery pipeline replaces that ritual with a repeatable process anyone on the team can trust.",
        ],
      },
      {
        heading: "The minimum useful pipeline",
        list: [
          "Every change goes through version control and a pull request, however small.",
          "Automated checks run on each pull request: build, tests, linting and a dependency scan.",
          "A merged change deploys automatically to a staging environment that mirrors production.",
          "Production releases are one approved action, not a sequence of manual commands.",
          "Every release can be rolled back to the previous version in minutes.",
        ],
        paragraphs: ["You do not need Kubernetes to benefit. A useful first pipeline does five things:"],
      },
      {
        heading: "Environments defined as code",
        paragraphs: [
          "When servers, databases and networks are described in Terraform or a similar tool, a lost environment can be rebuilt instead of remembered. The same definitions show exactly what is running and why, which helps with audits, cost reviews and handing work to new engineers.",
        ],
      },
      {
        heading: "Observability closes the loop",
        paragraphs: [
          "A pipeline tells you a release went out. Monitoring tells you whether it worked. Collect application logs centrally, track error rates and response times, and set alerts that reach a person rather than an unread inbox. Pair each alert with a short runbook so whoever is on call knows the first three things to check.",
        ],
      },
      {
        heading: "The payoff",
        paragraphs: [
          "Teams with a dependable pipeline release smaller changes more often, and smaller changes fail less and are easier to fix. They spend less time on release-day coordination and more on the product. For a small team, that time is the difference between keeping up and falling behind.",
        ],
      },
    ],
  },
  {
    slug: "custom-software-or-off-the-shelf",
    title: "Custom software or off-the-shelf? A decision framework",
    summary: "Five questions that show whether to buy, configure or build, and the hidden costs of each.",
    category: "Strategy",
    body: [
      {
        paragraphs: [
          "Buying a product is usually faster and cheaper to start. Building is usually more expensive to start and cheaper to adapt. The right choice depends less on technology than on how distinctive the process is and how long you expect to run it.",
        ],
      },
      {
        heading: "Five questions to ask",
        list: [
          "Is this process a source of advantage, or the same as everyone else's? Payroll rarely differentiates; a lending workflow might.",
          "How closely does the best available product fit, before customisation? Below roughly 70 percent, configuration costs climb quickly.",
          "What must it integrate with, and does the product offer documented APIs for those connections?",
          "Who will own and change it in three years, and what skills will they need?",
          "What does it cost over five years, including licences, customisation, upgrades and exit?",
        ],
        paragraphs: [],
      },
      {
        heading: "The hidden costs",
        paragraphs: [
          "Off-the-shelf products carry per-user licences that grow with you, customisations that break at upgrade time, and data you may struggle to export. Custom software carries maintenance, hosting and the need for people who understand the code. Neither is free after launch.",
        ],
      },
      {
        heading: "The common middle path",
        paragraphs: [
          "Many organisations land on a mix: a proven product for standard functions such as accounting and HR, and custom components where the process is distinctive, joined by a clean integration layer. That keeps licence spend focused and puts engineering effort where it creates value.",
          "Whatever you choose, insist on access to your own data in an open format and on documentation of every integration. Those two conditions keep your options open.",
        ],
      },
    ],
  },
  {
    slug: "acceptance-criteria-that-survive-delivery",
    title: "Writing acceptance criteria that survive delivery",
    summary: "How clear, testable criteria prevent the most expensive conversation in any project: \"that is not what we asked for\".",
    category: "Engineering",
    body: [
      {
        paragraphs: [
          "Most project disputes are not about bad code. They are about a feature that does exactly what was written and not what was meant. Acceptance criteria are where meaning gets pinned down, and they are worth more care than they usually receive.",
        ],
      },
      {
        heading: "Good criteria are testable",
        paragraphs: [
          "\"The report should load quickly\" cannot be accepted or rejected. \"The monthly report for one branch loads in under three seconds with a year of data\" can. Each criterion should describe an observable result that a tester, or an automated test, can confirm.",
        ],
      },
      {
        heading: "A simple structure",
        paragraphs: ["Many teams use the given, when, then form:"],
        list: [
          "Given a cashier with a till open,",
          "when they record a payment above the approval limit,",
          "then the payment is held for supervisor approval and the receipt is not printed until approval.",
        ],
      },
      {
        heading: "Cover the unhappy paths",
        paragraphs: [
          "Most of the effort in real systems sits in errors and exceptions: a network that drops mid-transaction, a duplicate submission, a user without permission. Write criteria for these cases explicitly. They are where production incidents come from.",
        ],
      },
      {
        heading: "Agree them before the work starts",
        paragraphs: [
          "Criteria written after development describe what was built, not what was needed. Review them with the people who will use the feature, keep them with the work item, and turn them into automated tests where possible. Then acceptance becomes a check, not a negotiation.",
        ],
      },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

export const readingMinutes = (i: Insight) => {
  const words = i.body.flatMap((s) => [s.heading ?? "", ...s.paragraphs, ...(s.list ?? [])]).join(" ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 220));
};
