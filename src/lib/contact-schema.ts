import { z } from "zod";
import { services } from "@/content/services";

// The Content Security Policy forbids eval, so stop Zod probing for it.
z.config({ jitless: true });

export const serviceOptions = [...services.map((s) => ({ value: s.slug, label: s.short })), { value: "other", label: "Something else" }];
export const budgetOptions = ["Not sure yet", "Under ₦2 million", "₦2–10 million", "₦10–50 million", "Above ₦50 million"] as const;
export const engagementOptions = ["Fixed-scope project", "Dedicated team", "Consulting or assessment", "Ongoing support", "Training", "Not sure yet"] as const;

const text = (min: number, max: number, message: string) => z.string().trim().min(min, message).max(max, `Keep this under ${max} characters.`);

export const contactSchema = z.object({
  name: text(2, 80, "Enter your name."),
  company: text(2, 120, "Enter your company or organisation."),
  email: z.string().trim().max(160).pipe(z.email("Enter a valid email address.")),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number."),
  service: z.string().refine((v) => serviceOptions.some((o) => o.value === v), "Choose a service."),
  budget: z.union([z.literal(""), z.enum(budgetOptions)]),
  engagement: z.enum(engagementOptions, "Choose an engagement type."),
  description: text(20, 4000, "Describe the project in at least 20 characters."),
  consent: z.boolean().refine((v) => v, "Tick the box so we can reply."),
  /** Honeypot: humans never see it. */
  website: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
