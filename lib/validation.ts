import { z } from "zod";

const FORBIDDEN_SUBSTRINGS = [
  "http",
  "https",
  "www",
  ".com",
  ".net",
  ".ru",
  "/",
  "t.me",
  "telegram.me",
  "instagram.com",
  "tiktok.com",
] as const;

const RELATIONSHIP_OPTIONS = [
  "Self",
  "Parent/Guardian",
  "Agent/Manager",
  "Photographer",
  "Other",
] as const;

function hasForbiddenSubstring(value: string): boolean {
  const lower = value.toLowerCase();
  return FORBIDDEN_SUBSTRINGS.some((sub) => lower.includes(sub));
}

export function normalizeUsername(value: string): string {
  return value.trim().replace(/^@+/, "").toLowerCase();
}

const tiktokInstagramSchema = z
  .string()
  .max(30, "Maximum 30 characters")
  .regex(/^[a-zA-Z0-9._]{1,30}$/, "Letters, numbers, dots and underscores only");

const tiktokSchema = z
  .string()
  .max(24, "TikTok: maximum 24 characters")
  .regex(/^[a-zA-Z0-9._]{1,24}$/, "Letters, numbers, dots and underscores only");

const telegramSchema = z
  .string()
  .min(5, "Telegram: minimum 5 characters")
  .max(32, "Telegram: maximum 32 characters")
  .regex(
    /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/,
    "Telegram: must start with a letter, then letters, numbers and underscores"
  );

function usernameRefine<T extends z.ZodType<string>>(schema: T) {
  return schema.refine((val) => !hasForbiddenSubstring(val), {
    message: "Links and domains are not allowed. Username only.",
  });
}

const phoneRegex = /^[+]?[\d\s\-()]{7,20}$/;

export const leadSchema = z.object({
  firstName: z.string().min(1, "Required").max(100, "Maximum 100 characters"),
  lastName: z.string().min(1, "Required").max(100, "Maximum 100 characters"),
  title: z.string().max(50).optional().or(z.literal("")),
  relationship: z.enum(RELATIONSHIP_OPTIONS, {
    message: "Please select an option",
  }),
  email: z.string().min(1, "Required").email("Invalid email format"),
  phone: z
    .string()
    .min(1, "Required")
    .regex(phoneRegex, "Invalid phone number format"),
  tiktok: usernameRefine(tiktokSchema),
  instagram: usernameRefine(tiktokInstagramSchema),
  telegram: usernameRefine(telegramSchema),
  consent: z.boolean().refine((v) => v === true, {
    message: "You must agree to the processing of your data",
  }),
  honeypot: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export function validateAndNormalizeLead(
  raw: unknown
): { success: true; data: LeadInput } | { success: false; errors: Record<string, string> } {
  if (typeof raw !== "object" || raw === null) {
    return { success: false, errors: { _form: "Invalid data format" } };
  }

  const obj = raw as Record<string, unknown>;

  const normalized = {
    firstName: typeof obj.firstName === "string" ? obj.firstName.trim() : "",
    lastName: typeof obj.lastName === "string" ? obj.lastName.trim() : "",
    title: typeof obj.title === "string" ? obj.title.trim() : "",
    relationship:
      typeof obj.relationship === "string" && RELATIONSHIP_OPTIONS.includes(obj.relationship as (typeof RELATIONSHIP_OPTIONS)[number])
        ? obj.relationship
        : "",
    email: typeof obj.email === "string" ? obj.email.trim() : "",
    phone: typeof obj.phone === "string" ? obj.phone.trim().replace(/\s+/g, " ") : "",
    tiktok: typeof obj.tiktok === "string" ? normalizeUsername(obj.tiktok) : "",
    instagram: typeof obj.instagram === "string" ? normalizeUsername(obj.instagram) : "",
    telegram: typeof obj.telegram === "string" ? normalizeUsername(obj.telegram) : "",
    consent: obj.consent === true,
    honeypot: typeof obj.honeypot === "string" ? obj.honeypot : "",
  };

  const result = leadSchema.safeParse(normalized);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  result.error.issues.forEach((e) => {
    const path = e.path.join(".");
    if (path && !errors[path]) {
      errors[path] = e.message;
    }
  });
  return { success: false, errors };
}
