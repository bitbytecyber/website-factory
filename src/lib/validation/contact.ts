import { z } from "zod";

/** Shared by the client form (React Hook Form) and the server action. */
export const engagementValues = ["discovery", "build", "embedded", "unsure"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120, "Name is too long."),
  email: z.email("Please enter a valid email address.").trim().max(254),
  company: z.string().trim().max(160, "Company name is too long.").optional().or(z.literal("")),
  engagement: z.enum(engagementValues, { error: "Please choose an option." }),
  message: z
    .string()
    .trim()
    .min(20, "A few more details would help — at least 20 characters.")
    .max(5000, "Please keep your message under 5,000 characters."),
  /** Honeypot: must stay empty. Hidden from people, often filled by bots. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<Record<keyof ContactInput, string[]>>;

export type ContactResult =
  | { status: "success" }
  | { status: "invalid"; fieldErrors: ContactFieldErrors }
  | { status: "error"; message: string };
