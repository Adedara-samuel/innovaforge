/** Commercial answers here describe company policy: confirm each one before launch. */
export const faqGroups: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: "Working with us",
    items: [
      { q: "What kinds of organisations do you work with?", a: "Hospitals and clinics, financial institutions, schools and universities, manufacturers, logistics operators, public sector bodies, retailers and corporate organisations. Most of our work is in Nigeria, and we work with clients elsewhere remotely." },
      { q: "How does an engagement start?", a: "With a conversation about what you are trying to change. We then run a short discovery to understand users, processes, existing systems and constraints, and follow it with a written proposal covering approach, scope, timeline and cost." },
      { q: "Can you work alongside our in-house IT team?", a: "Yes. Many engagements combine our engineers with your staff. We agree responsibilities at the start, work in your repositories where possible, and leave documentation and training so your team can carry on." },
      { q: "Do you work on-site or remotely?", a: "Both. Discovery workshops, training and go-live support often work best on-site. Day-to-day engineering is usually remote, with regular demonstrations so you see progress throughout." },
      { q: "Will you sign a non-disclosure agreement?", a: "Yes. We are happy to sign a mutual NDA before you share sensitive details about your systems or plans." },
    ],
  },
  {
    group: "Cost and contracts",
    items: [
      { q: "How do you price projects?", a: "Well-defined work is priced as a fixed-scope project after discovery. Where scope will evolve, we provide a dedicated team billed for the time used, with a regular review of priorities and spend. Advisory work and assessments are priced per engagement." },
      { q: "Why do you need discovery before giving a firm price?", a: "Because most cost overruns come from assumptions made before anyone understood the problem. Discovery turns those assumptions into decisions, so the price you receive reflects the work actually needed." },
      { q: "Who owns the software you build?", a: "You do. On completion and payment, the source code, infrastructure definitions and documentation produced for you are handed over, so you are free to maintain the system with us, in-house or with another supplier." },
      { q: "How are payments structured?", a: "Fixed-scope projects are normally paid in milestones tied to delivered, demonstrable results. Dedicated team engagements are invoiced monthly." },
    ],
  },
  {
    group: "Delivery and support",
    items: [
      { q: "How will we know how the project is going?", a: "You will see working software regularly, usually every one or two weeks, along with a short written status covering progress, risks and decisions needed from you." },
      { q: "How do you approach security?", a: "As part of delivery rather than a final check: access control, input validation, encryption, dependency scanning and security testing are built into how we work, and designs account for the Nigeria Data Protection Act 2023." },
      { q: "What happens after go-live?", a: "We provide a stabilisation period after launch, then optional ongoing support covering monitoring, fixes, updates and improvements, with response times agreed in writing." },
      { q: "Can you take over a system someone else built?", a: "Yes. We start with a technical assessment of the code, infrastructure and documentation, explain the risks we find, and propose a plan to stabilise it before adding features." },
    ],
  },
  {
    group: "Training",
    items: [
      { q: "Do I need experience to join an IT Academy track?", a: "Some tracks suit beginners; others assume programming basics. Tell us your background when you enquire and we will recommend a starting point." },
      { q: "Can you train our staff on a system you delivered?", a: "Yes. Handover training for administrators and users is part of our delivery approach, and we run longer corporate programmes for teams adopting new technology." },
    ],
  },
];
