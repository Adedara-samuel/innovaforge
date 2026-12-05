/**
 * `challenges`: problems organisations in the sector commonly face.
 * `context`: standards, regulators and constraints a system must respect.
 * Regulatory references are general orientation, not legal advice.
 */
export const industries = [
  {
    slug: "healthcare", name: "Healthcare",
    need: "Connected clinical, diagnostic and billing records with controlled access.",
    systems: ["Hospital management", "EMR and EHR", "HL7 and FHIR exchange", "Laboratory information systems", "Health insurance claims"],
    flow: ["Registration", "Clinical record", "Diagnostics", "Billing"],
    challenges: ["Duplicate patient records across departments", "Results re-typed between laboratory, ward and billing", "Paper folders that cannot follow the patient", "Claims rejected for missing or inconsistent data"],
    context: ["Health data is sensitive personal data under the Nigeria Data Protection Act 2023", "HL7 v2 messaging and FHIR APIs for interoperability", "ICD-10 and LOINC coding for diagnoses and tests", "Claims processes aligned with NHIA and HMO requirements"],
  },
  {
    slug: "finance", name: "Finance and Banking",
    need: "Auditable transactions, reconciliation and secure service integration.",
    systems: ["Core banking integrations", "Reconciliation tools", "Customer portals", "Loan origination", "Regulatory reporting"],
    flow: ["Channel", "Authorisation", "Ledger", "Reconciliation"],
    challenges: ["Manual reconciliation across channels and settlement files", "Fraud risk on instant transfers and cards", "Slow onboarding and KYC checks", "Reporting assembled by hand from several systems"],
    context: ["Central Bank of Nigeria guidelines, including its risk-based cybersecurity framework", "PCI DSS where card data is stored, processed or transmitted", "BVN and NIN identity verification during onboarding", "Integration with NIBSS instant payment and settlement services"],
  },
  {
    slug: "education", name: "Education",
    need: "Admissions, learning, assessment and administration on dependable platforms.",
    systems: ["School management", "Learning platforms", "Result processing", "Fee collection", "Parent and student portals"],
    flow: ["Admission", "Enrolment", "Assessment", "Results"],
    challenges: ["Result computation errors and late transcripts", "Fees tracked separately from student records", "Unreliable connectivity for students and staff", "Peak load at admission and result release"],
    context: ["Children's data requires extra care under the NDPA", "Admission processes that interface with JAMB's CAPS for tertiary institutions", "Offline-capable and low-bandwidth design for real network conditions", "Accessible interfaces for students with disabilities"],
  },
  {
    slug: "manufacturing", name: "Manufacturing",
    need: "Visibility from raw material to finished goods, tied to planning and quality.",
    systems: ["ERP and inventory", "Production tracking", "IoT monitoring", "Quality management", "Maintenance planning"],
    flow: ["Materials", "Production", "Quality", "Dispatch"],
    challenges: ["Stock figures that disagree with the warehouse floor", "Downtime discovered after the shift, not during it", "Batch records kept on paper", "Planning done in spreadsheets detached from actual output"],
    context: ["Batch traceability expected by NAFDAC for regulated food, drug and cosmetic products", "Product standards set by the Standards Organisation of Nigeria", "Edge buffering so machine data survives power and network interruptions", "Overall equipment effectiveness (OEE) as a shared production measure"],
  },
  {
    slug: "logistics", name: "Logistics and Transportation",
    need: "Live status of orders, vehicles and deliveries with proof at each hand-off.",
    systems: ["Fleet and tracking", "Dispatch tools", "Warehouse systems", "Driver mobile apps", "Customer tracking pages"],
    flow: ["Order", "Assignment", "Transit", "Delivery"],
    challenges: ["Customers calling to ask where their delivery is", "Disputed deliveries without proof", "Fuel and route costs that are hard to attribute", "Drivers working in areas with patchy mobile coverage"],
    context: ["Offline-first mobile apps that sync when coverage returns", "Electronic proof of delivery with photo, signature and location", "GPS telematics integrated with dispatch and billing", "Location data handled as personal data under the NDPA"],
  },
  {
    slug: "government", name: "Government and Public Sector",
    need: "Accessible citizen services with records, approvals and accountability.",
    systems: ["Case management", "Document management", "Service portals", "Revenue collection", "Records digitisation"],
    flow: ["Application", "Verification", "Approval", "Record"],
    challenges: ["Applications lost between desks and offices", "Citizens travelling to submit and collect documents", "Revenue collected without a reliable audit trail", "Archives of paper records at risk of damage"],
    context: ["NITDA guidance on public sector information technology", "Identity verification against the National Identity Number (NIN)", "Accessibility in line with WCAG for citizen-facing services", "Audit trails and retention suited to public records"],
  },
  {
    slug: "retail", name: "Retail and Commerce",
    need: "One accurate view of stock, sales and customers across channels.",
    systems: ["Commerce platforms", "Inventory control", "CRM", "Point of sale", "Loyalty programmes"],
    flow: ["Catalogue", "Checkout", "Fulfilment", "Insight"],
    challenges: ["Stock sold online that is not on the shelf", "Payments by card, transfer and cash reconciled by hand", "Customer data scattered across channels", "Branch performance visible only at month end"],
    context: ["Payment gateway integration for card, transfer and USSD payments", "PCI DSS scope kept small by tokenised card handling", "Marketing consent recorded as the NDPA requires", "Point of sale that keeps trading when the network drops"],
  },
  {
    slug: "corporate", name: "Corporate Organisations",
    need: "Internal operations that run without spreadsheets passing between departments.",
    systems: ["HRMS and payroll", "Workflow automation", "Business intelligence", "Document management", "Procurement"],
    flow: ["Request", "Approval", "Action", "Report"],
    challenges: ["Approvals that stall in email inboxes", "Payroll prepared manually each month", "Several versions of the same report", "Staff records spread across files and folders"],
    context: ["Payroll deductions for PAYE, pension under the Pension Reform Act 2014, and NHF", "Single sign-on and role-based access across internal tools", "Audit trails on approvals and financial changes", "Employee data handled under the NDPA"],
  },
];
