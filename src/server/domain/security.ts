export type GlobalRoleKey = "USER" | "SUPERADMIN";
export type WorkspaceRoleKey = "OWNER" | "MARKETER" | "ACCOUNTANT";

export type WorkspacePermission =
  | "workspace:view_dashboard"
  | "workspace:view_roadmap"
  | "workspace:manage_projects"
  | "workspace:manage_knowledge_rag"
  | "workspace:view_billing"
  | "workspace:manage_settings_and_invites";

const ROLE_PERMISSIONS_MAP: Record<
  WorkspaceRoleKey,
  ReadonlySet<WorkspacePermission>
> = {
  OWNER: new Set<WorkspacePermission>([
    "workspace:view_dashboard",
    "workspace:view_roadmap",
    "workspace:manage_projects",
    "workspace:manage_knowledge_rag",
    "workspace:view_billing",
    "workspace:manage_settings_and_invites",
  ]),
  MARKETER: new Set<WorkspacePermission>([
    "workspace:view_dashboard",
    "workspace:view_roadmap",
    "workspace:manage_projects",
    "workspace:manage_knowledge_rag",
  ]),
  ACCOUNTANT: new Set<WorkspacePermission>(["workspace:view_billing"]),
};

export function hasWorkspacePermission(
  role: WorkspaceRoleKey | null | undefined,
  permission: WorkspacePermission,
): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS_MAP[role]?.has(permission) ?? false;
}

export function checkZeroBurnKnowledgeAccess(params: {
  role: WorkspaceRoleKey | null | undefined;
  isPaidActive: boolean;
}): {
  allowed: boolean;
  code: "OK" | "FORBIDDEN_ROLE" | "PAYMENT_REQUIRED_ZERO_BURN";
} {
  if (!hasWorkspacePermission(params.role, "workspace:manage_knowledge_rag")) {
    return { allowed: false, code: "FORBIDDEN_ROLE" };
  }
  if (!params.isPaidActive) {
    return { allowed: false, code: "PAYMENT_REQUIRED_ZERO_BURN" };
  }
  return { allowed: true, code: "OK" };
}

// ============================================================================
// STEP-UP SESSION SIGNING & VERIFICATION (Web Crypto API — Edge & Node Ready)
// ============================================================================

export const CP_SESSION_COOKIE_NAME = "mit3_cp_session";
export const CP_SESSION_TTL_SECONDS = 4 * 60 * 60; // 4 часа активности пульта

export interface ControlPlaneSessionPayload {
  userId: string;
  telegramChatId: string;
  ipSubnet: string;
  uaHash: string;
  expiresAtUnix: number;
}

export function extractIpSubnet(rawIp: string | null | undefined): string {
  if (
    !rawIp ||
    rawIp === "::1" ||
    rawIp === "127.0.0.1" ||
    rawIp === "::ffff:127.0.0.1"
  )
    return "localhost";
  const firstIp = rawIp.split(",")[0]?.trim() ?? "";
  if (firstIp.includes(".")) {
    const parts = firstIp.split(".");
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.0/24`;
    }
  }
  if (firstIp.includes(":")) {
    const groups = firstIp.split(":").slice(0, 3);
    return `${groups.join(":")}::/48`;
  }
  return "unknown";
}

function toHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i]!.toString(16).padStart(2, "0");
  }
  return hex;
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function hashUserAgent(
  userAgent: string | null | undefined,
): Promise<string> {
  const normalized = (userAgent ?? "unknown").trim().slice(0, 256);
  const data = new TextEncoder().encode(normalized);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
  return toHex(digest).slice(0, 24);
}

async function signHmacSha256(
  message: string,
  secret: string,
): Promise<string> {
  const enc = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await globalThis.crypto.subtle.sign(
    "HMAC",
    key,
    enc.encode(message),
  );
  return toHex(sig);
}

export async function createControlPlaneCookieValue(
  payload: ControlPlaneSessionPayload,
  secret: string,
): Promise<string> {
  const rawJson = JSON.stringify(payload);
  const encodedPayload = btoa(encodeURIComponent(rawJson));
  const signature = await signHmacSha256(encodedPayload, secret);
  return `${encodedPayload}.${signature}`;
}

export async function verifyControlPlaneCookieValue(params: {
  cookieValue: string | undefined;
  secret: string;
  expectedOwnerTelegramId: string;
  currentIpSubnet: string;
  currentUaHash: string;
  nowUnix?: number;
}): Promise<{ valid: boolean; payload: ControlPlaneSessionPayload | null }> {
  if (
    !params.cookieValue ||
    !params.secret ||
    !params.expectedOwnerTelegramId
  ) {
    return { valid: false, payload: null };
  }

  const parts = params.cookieValue.split(".");
  if (parts.length !== 2) return { valid: false, payload: null };

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return { valid: false, payload: null };

  const expectedSig = await signHmacSha256(encodedPayload, params.secret);
  if (!constantTimeEqual(providedSig, expectedSig)) {
    return { valid: false, payload: null };
  }

  try {
    const jsonStr = decodeURIComponent(atob(encodedPayload));
    const parsed = JSON.parse(jsonStr) as ControlPlaneSessionPayload;
    const now = params.nowUnix ?? Math.floor(Date.now() / 1000);

    if (parsed.expiresAtUnix <= now) return { valid: false, payload: null };
    if (parsed.telegramChatId !== params.expectedOwnerTelegramId)
      return { valid: false, payload: null };
    if (parsed.ipSubnet !== params.currentIpSubnet)
      return { valid: false, payload: null };
    if (parsed.uaHash !== params.currentUaHash)
      return { valid: false, payload: null };

    return { valid: true, payload: parsed };
  } catch {
    return { valid: false, payload: null };
  }
}

// ============================================================================
// ЗАЩИТА ПДН ПО 152-ФЗ: МАСКИРОВАНИЕ ТЕЛЕФОНОВ И САНИТАЙЗЕР /r/[hash] (GAP-06)
// ============================================================================

export function maskPhoneNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 10) return "+7 (***) ***-**-**";
  const lastTwo = digits.slice(-2);
  const firstCode =
    digits.length === 11 ? digits.slice(1, 2) : digits.slice(0, 1);
  return `+7 (${firstCode}**) ***-**-${lastTwo}`;
}

const PHONE_REGEX =
  /(?:\+7|8|7)[\s\-()]*\d{3}[\s\-()]*\d{3}[\s\-]*\d{2}[\s\-]*\d{2}|\b\d{3}[\s.-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}\b/g;
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const INN_REGEX = /(?<!\d)\d{10}(?:\d{2})?(?!\d)/g;

export function sanitizeTextFromPdn(input: string): string {
  return input
    .replace(PHONE_REGEX, "[ТЕЛЕФОН СКРЫТ]")
    .replace(EMAIL_REGEX, "[EMAIL СКРЫТ]")
    .replace(INN_REGEX, "[ИНН СКРЫТ]");
}

export function sanitizePublicReportPayload<T>(payload: T): T {
  if (typeof payload === "string") {
    return sanitizeTextFromPdn(payload) as unknown as T;
  }
  if (Array.isArray(payload)) {
    return payload.map((item) =>
      sanitizePublicReportPayload(item),
    ) as unknown as T;
  }
  if (payload !== null && typeof payload === "object") {
    const cleaned: Record<string, unknown> = Object.create(null) as Record<
      string,
      unknown
    >;
    for (const [key, value] of Object.entries(payload)) {
      const lowerKey = key.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (
        lowerKey.includes("phone") ||
        lowerKey.includes("email") ||
        lowerKey.includes("inn") ||
        lowerKey.includes("kpp") ||
        lowerKey.includes("ogrn") ||
        lowerKey.includes("snils") ||
        lowerKey.includes("fullname") ||
        lowerKey.includes("fio") ||
        lowerKey.includes("lastname") ||
        lowerKey.includes("surname") ||
        lowerKey.includes("firstname") ||
        lowerKey.includes("patronymic") ||
        lowerKey.includes("passport") ||
        lowerKey === "name" ||
        lowerKey.includes("telegram") ||
        lowerKey === "tg" ||
        lowerKey.includes("address") ||
        lowerKey.includes("birthday") ||
        lowerKey.includes("contactname") ||
        lowerKey.includes("owner")
      ) {
        cleaned[key] = "[СКРЫТО 152-ФЗ]";
      } else {
        cleaned[key] = sanitizePublicReportPayload(value);
      }
    }
    return cleaned as T;
  }
  return payload;
}
