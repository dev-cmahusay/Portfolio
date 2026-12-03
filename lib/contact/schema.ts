import { z } from "zod";

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function sanitizeText(value: string): string {
  return value.replace(CONTROL_CHARS_RE, "").trim();
}

export const contactPayloadSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Name must be at least 2 characters.")
        .max(100, "Name must be 100 characters or fewer."),
    ),
  email: z
    .string({ error: "Please enter your email address." })
    .transform((v) => sanitizeText(v).toLowerCase())
    .pipe(
      z
        .string()
        .max(254, "Email address is too long.")
        .email("Please enter a valid email address."),
    ),
  message: z
    .string({ error: "Please enter a message." })
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(10, "Message must be at least 10 characters.")
        .max(2000, "Message must be 2,000 characters or fewer."),
    ),
  /** Hidden honeypot field — must stay empty for real visitors */
  website: z.string().optional().default(""),
  /** Signed render-timestamp token used to detect instant scripted submissions */
  formToken: z.string().optional().default(""),
});

export type ContactPayload = z.infer<typeof contactPayloadSchema>;

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  fieldErrors?: ContactFieldErrors;
}
