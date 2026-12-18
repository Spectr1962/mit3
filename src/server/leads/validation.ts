import { z } from "zod";

export function normalizeContact(contact: string): string {
  const trimmed = contact.trim();
  const isPhoneLike = /^[+\d()\s.-]+$/.test(trimmed);
  if (!isPhoneLike) return trimmed;

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    throw new Error("Укажите корректный телефон");
  }

  if (trimmed.startsWith("+")) {
    if (digits.startsWith("7") && digits.length === 11) {
      return normalizeRussianNumber(digits.slice(1));
    }
    if (!digits.startsWith("0")) return `+${digits}`;
  }

  if (digits.length === 10) return normalizeRussianNumber(digits);
  if (digits.length === 11 && (digits.startsWith("8") || digits.startsWith("7"))) {
    return normalizeRussianNumber(digits.slice(1));
  }

  throw new Error("Укажите телефон в международном формате");
}

function normalizeRussianNumber(nationalNumber: string): string {
  if (!/^[3-9]\d{9}$/.test(nationalNumber)) {
    throw new Error("Укажите корректный российский телефон");
  }
  return `+7${nationalNumber}`;
}

export const leadInputSchema = z.object({
  name: z.string().trim().min(2, "Укажите ваше имя (минимум 2 символа)"),
  contact: z.string().trim().min(5, "Укажите телефон, Telegram или Email").transform((value, ctx) => {
    try {
      const normalized = normalizeContact(value);
      return normalized.includes("@") ? normalized.toLowerCase() : normalized;
    } catch (error) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: error instanceof Error ? error.message : "Укажите корректный контакт",
      });
      return z.NEVER;
    }
  }),
  serviceSlug: z.string().optional(),
  message: z.string().optional(),
  consent: z.boolean().refine((accepted) => accepted, {
    message: "Требуется согласие на обработку персональных данных",
  }),
});
