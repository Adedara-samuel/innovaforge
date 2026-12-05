/**
 * Solution blueprints: reference designs showing how we would approach common problems.
 * They describe capability, not completed client engagements. Real case studies go in projects.ts.
 */
export const blueprints = [
  {
    title: "Hospital information platform",
    sector: "Healthcare",
    problem: "Patient details re-entered at every desk, results printed and carried, and bills that miss services delivered.",
    approach: ["Single registration issuing one hospital number", "Interface engine routing HL7 v2 messages between departments", "Laboratory and radiology orders and results flowing to the clinical record", "Charges raised automatically from clinical events", "FHIR API for portals and reporting"],
    stack: ["NestJS", "PostgreSQL", "HL7 v2", "FHIR", "React"],
    href: "/services/healthcare-technology",
  },
  {
    title: "Enterprise operations suite",
    sector: "Corporate",
    problem: "HR, payroll, inventory and approvals handled in separate tools and spreadsheets, with reports that never agree.",
    approach: ["One shared data model for staff, departments, assets and cost centres", "Configurable approval workflows with an audit trail", "Payroll with statutory deductions computed from HR records", "Single sign-on and role-based access across modules", "Dashboards built on the same data as daily operations"],
    stack: ["Spring Boot", "PostgreSQL", "Next.js", "Keycloak"],
    href: "/services/enterprise-integration",
  },
  {
    title: "Cloud delivery foundation",
    sector: "Any",
    problem: "Hand-built servers, manual releases and no clear way to recover after a failure.",
    approach: ["Environments defined in Terraform and kept in version control", "Containerised applications with a build-test-release pipeline", "Staging that mirrors production for every change", "Central logging, metrics and alerting with runbooks", "Backups restored on a schedule to prove they work"],
    stack: ["Terraform", "Docker", "GitHub Actions", "AWS or Azure"],
    href: "/services/cloud-devops",
  },
  {
    title: "Field delivery and proof-of-delivery app",
    sector: "Logistics",
    problem: "Customers chase delivery status by phone and disputed deliveries cannot be settled.",
    approach: ["Dispatch console assigning orders to drivers and vehicles", "Offline-first driver app that syncs when coverage returns", "Proof of delivery with photo, signature and location", "Live tracking links sent to customers", "Delivery data feeding invoicing automatically"],
    stack: ["React Native", "Node.js", "PostgreSQL", "Maps APIs"],
    href: "/services/software-engineering",
  },
  {
    title: "School management and result processing",
    sector: "Education",
    problem: "Results computed by hand, fees tracked separately and parents with no visibility.",
    approach: ["Student records from admission to graduation", "Assessment entry with validated, automatic result computation", "Fee schedules, payments and receipts linked to each student", "Parent and student portal that works on low bandwidth", "Audit trail on every grade change"],
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    href: "/services/software-engineering",
  },
  {
    title: "Payments reconciliation service",
    sector: "Finance",
    problem: "Finance staff matching transfers, card settlements and ledger entries by hand each morning.",
    approach: ["Automated import of bank statements and settlement files", "Matching rules with confidence scores and an exceptions queue", "Every adjustment logged with who, when and why", "Daily reconciliation reports ready before the working day starts", "Alerts on unusual volumes or unmatched values"],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Scheduled pipelines"],
    href: "/services/enterprise-integration",
  },
];
