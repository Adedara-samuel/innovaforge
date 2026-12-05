export type Service = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  problem: string;
  capabilities: { title: string; detail: string }[];
  deliverables: string[];
  cta: string;
};

const c = (title: string, detail: string) => ({ title, detail });

export const services: Service[] = [
  {
    slug: "software-engineering",
    name: "Software Engineering & Product Development",
    short: "Software Engineering",
    summary: "Custom applications, platforms and APIs engineered to be maintained for years, not demonstrated once.",
    problem: "Off-the-shelf tools stop fitting when your processes are specific, and ageing systems become expensive to change. We design software around how your organisation actually operates.",
    capabilities: [
      c("Custom software", "Systems modelled on your workflows, rules and reporting needs."),
      c("Web and mobile applications", "Responsive web and cross-platform mobile products sharing one well-defined backend."),
      c("Enterprise applications", "Role-based, auditable applications for multi-department use."),
      c("API and backend engineering", "Versioned, documented services with authentication, validation and observability."),
      c("SaaS platforms", "Multi-tenant architecture, subscription management and tenant isolation."),
      c("Database engineering", "Data modelling, query performance, migrations and backup strategy."),
      c("Software modernisation", "Incremental replacement of legacy systems without halting operations."),
    ],
    deliverables: ["Architecture and data model", "Source code and automated tests", "Deployment pipeline", "Technical and user documentation"],
    cta: "Discuss a software build",
  },
  {
    slug: "cloud-devops",
    name: "Cloud, DevOps & Infrastructure Engineering",
    short: "Cloud & DevOps",
    summary: "Cloud architecture, delivery automation and infrastructure that can be rebuilt from code.",
    problem: "Manual deployments and undocumented servers make every release a risk. We make environments reproducible, observable and recoverable.",
    capabilities: [
      c("AWS, Azure and Google Cloud", "Platform selection, landing zones and migration planning."),
      c("Cloud architecture", "Designs sized for availability, security and cost."),
      c("CI/CD automation", "Build, test and release pipelines with controlled promotion and rollback."),
      c("Docker and Kubernetes", "Containerisation and orchestration where the workload justifies it."),
      c("Infrastructure as Code", "Terraform and Ansible definitions kept under version control."),
      c("Server administration", "Linux hardening, patching, access control and backups."),
      c("Monitoring and reliability", "Metrics, logs, alerting and incident runbooks."),
    ],
    deliverables: ["Environment architecture", "Infrastructure code", "Release pipelines", "Monitoring dashboards and runbooks"],
    cta: "Review your infrastructure",
  },
  {
    slug: "enterprise-integration",
    name: "Enterprise Solutions & Systems Integration",
    short: "Enterprise & Integration",
    summary: "Business systems implemented and connected so that data is entered once and trusted everywhere.",
    problem: "Disconnected finance, HR, sales and operations tools force re-keying and conflicting reports. We integrate them around a shared model of your business.",
    capabilities: [
      c("ERP and CRM", "Selection, implementation and extension around core processes."),
      c("HRMS", "Employee records, leave, performance and self-service."),
      c("Document management", "Controlled storage, retrieval, approvals and retention."),
      c("Payroll and inventory", "Accurate calculations, stock control and reconciliation."),
      c("Enterprise APIs", "A governed interface layer for internal and partner systems."),
      c("Middleware and interoperability", "Message routing, transformation and reliable delivery between systems."),
    ],
    deliverables: ["Process and system map", "Integration specifications", "Configured and connected systems", "Data migration plan"],
    cta: "Plan an integration",
  },
  {
    slug: "healthcare-technology",
    name: "Healthcare & Specialised Technology Solutions",
    short: "Healthcare Technology",
    summary: "Clinical and hospital systems built around patient safety, traceability and interoperability.",
    problem: "Paper records and isolated departmental systems delay care and obscure the patient history. We connect registration, clinical, diagnostic and billing workflows.",
    capabilities: [
      c("Hospital Management Systems", "Admission, appointments, wards, pharmacy and billing."),
      c("EMR and EHR", "Structured clinical records with role-based access and audit trails."),
      c("Laboratory Information Systems", "Orders, specimen tracking, result validation and reporting."),
      c("Radiology Information Systems", "Scheduling, worklists and report management."),
      c("PACS", "Storage, retrieval and viewing of medical images."),
      c("HL7 and FHIR integration", "Standards-based exchange between clinical systems and devices."),
      c("Healthcare automation", "Fewer manual hand-offs in routine clinical administration."),
    ],
    deliverables: ["Clinical workflow analysis", "Interface specifications", "Access and audit model", "Training and rollout plan"],
    cta: "Discuss a healthcare system",
  },
  {
    slug: "consulting",
    name: "Technology Consulting & Digital Transformation",
    short: "Consulting & Transformation",
    summary: "Independent assessment, architecture and delivery leadership before and during major technology investment.",
    problem: "Technology spending often precedes a clear definition of the problem. We establish what to change, in what order, and how success will be judged.",
    capabilities: [
      c("IT consulting", "Practical advice on platforms, vendors and operating models."),
      c("Digital transformation strategy", "A sequenced roadmap tied to business outcomes."),
      c("Technology assessments", "Evidence-based review of systems, risks and technical debt."),
      c("Architecture consulting", "Target architectures and design reviews."),
      c("Business process digitalisation", "Redesigning processes before automating them."),
      c("Technical project management", "Planning, dependency control and transparent reporting."),
    ],
    deliverables: ["Assessment report", "Target architecture", "Prioritised roadmap", "Delivery governance"],
    cta: "Request an assessment",
  },
  {
    slug: "quality-security",
    name: "Quality Assurance & Technology Security",
    short: "Quality & Security",
    summary: "Testing and security practices that find defects before your users or an attacker do.",
    problem: "Late, manual testing lets regressions and vulnerabilities reach production. We build verification into every stage of delivery.",
    capabilities: [
      c("Software testing", "Test strategy, functional and exploratory testing."),
      c("Automated testing", "Maintainable unit, integration and end-to-end suites."),
      c("API testing", "Contract, validation and authorisation checks."),
      c("Performance testing", "Load behaviour measured against agreed targets."),
      c("Application security assessments", "Review against recognised risks such as the OWASP Top 10."),
      c("Secure development practices", "Threat modelling, dependency review and secrets handling."),
    ],
    deliverables: ["Test strategy", "Automated test suites", "Findings with severity and remediation", "Release readiness criteria"],
    cta: "Arrange a quality review",
  },
  {
    slug: "it-academy",
    name: "IT Academy & Professional Development",
    short: "IT Academy",
    summary: "Project-based technology training for individuals, graduates and corporate teams.",
    problem: "Theory alone does not prepare people to ship and operate software. Our programmes are organised around building real systems.",
    capabilities: [
      c("Software engineering", "Foundations, version control, design and delivery."),
      c("Backend and frontend development", "APIs, data and modern interfaces."),
      c("Cloud and DevOps", "Linux, containers, pipelines and cloud services."),
      c("Database management", "Modelling, SQL, performance and recovery."),
      c("QA and automation", "Test design and automation tooling."),
      c("Corporate technology training", "Programmes shaped around your team's stack."),
      c("Internship and mentorship", "Supervised practical experience and guidance."),
    ],
    deliverables: ["Defined learning track", "Practical projects", "Mentor feedback", "On-site or virtual delivery"],
    cta: "Enquire about training",
  },
  {
    slug: "innovation-research",
    name: "Innovation, Research & Emerging Technologies",
    short: "Innovation & Research",
    summary: "Applied AI, automation, analytics and connected devices, validated on real data before scaling.",
    problem: "Emerging technology fails when it starts from the tool instead of the decision it should improve. We prototype, measure and only then scale.",
    capabilities: [
      c("Artificial intelligence", "Assistive and decision-support features inside existing products."),
      c("Machine learning", "Data preparation, model evaluation and monitoring."),
      c("Intelligent automation", "Automating document and workflow tasks with human review."),
      c("Predictive analytics", "Forecasting with stated assumptions and error measures."),
      c("IoT", "Device data collection, transport and alerting."),
      c("Business intelligence", "Reliable data models and decision dashboards."),
      c("Research and development", "Time-boxed investigation with documented findings."),
    ],
    deliverables: ["Feasibility assessment", "Working prototype", "Evaluation results", "Path to production"],
    cta: "Explore a prototype",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
