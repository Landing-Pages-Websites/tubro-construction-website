import { captchaMode, stagingTokenAccepted, STAGING_SENTINEL } from "./lead-policy";
import { validateLeadFields, type FieldRequirements } from "./lead-validation";
import { PROJECT_TYPES } from "./content";
import { ADDED_CITY_ROUTES, SITE_ROUTES } from "./routes";
import { formKeyForSlug } from "./form-keys";

export type LeadPayload = { form_key: string; form_data: Record<string, unknown>; [key: string]: unknown };
const MAX_BODY_BYTES = 24_000;
const CAREER_TYPES = ["Carpentry", "Project support", "Painting", "General construction", "Other"];
/** /handyman is not a sitemap route, so its request form is allowlisted on its own with a single project type. */
const HANDYMAN_FORM_KEY = formKeyForSlug("handyman");
const HANDYMAN_TYPES = ["Handyman"];
const NO_CONSENT_KEYS = new Set(["homepage_estimate", "estimate_bathroom_remodeling"]);
const FORM_SLUGS = new Set(["about-us", "bathroom-remodeling", "careers", "contact", "general-contractor", "custom-home-services", "schedule-an-estimate"]);
const FORM_KEYS = new Set(["homepage_estimate", HANDYMAN_FORM_KEY, ...[...SITE_ROUTES, ...ADDED_CITY_ROUTES].filter((route) => FORM_SLUGS.has(route.slug) || route.path.startsWith("/service-area/")).map((route) => formKeyForSlug(route.slug))]);
/** powIssuedAt/powNonce are still accepted from pages cached before the proof-of-work fallback was retired, so they get the same 403 as any unverified post. */
const PAYLOAD_KEYS = new Set(["form_key", "form_data", "page_url", "captchaToken", "powIssuedAt", "powNonce", "website", "customer_id", "site_id", "source_provider"]);
const FIELD_KEYS = ["name", "email", "phone", "projectDetails", "projectType", "projectCity", "consent", "resumeFileName", "pageVariant", "utmSource", "utmMedium", "utmCampaign", "utmTerm", "utmContent", "utmPlatform", "gclid", "fbclid", "fbc"];

function projectTypesFor(formKey: string): readonly string[] {
  if (formKey === "careers_application") return CAREER_TYPES;
  if (formKey === HANDYMAN_FORM_KEY) return HANDYMAN_TYPES;
  return PROJECT_TYPES;
}

export function requirementsFor(formKey: string): FieldRequirements {
  return { consent: !NO_CONSENT_KEYS.has(formKey), projectType: true, projectTypes: projectTypesFor(formKey), resume: formKey === "careers_application" };
}

export async function readLeadPayload(request: Request): Promise<LeadPayload> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") throw new Error("Send the form as JSON.");
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw new Error("Request is too large.");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("The form is empty.");
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) { await reader.cancel(); throw new Error("Request is too large."); }
      chunks.push(value);
    }
    const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid form.");
    return parsed as LeadPayload;
  } catch { throw new Error("Unable to read this form. Check its size and format, then try again."); }
}

export function payloadErrors(body: LeadPayload): Record<string, string> {
  if (Object.keys(body).some((key) => !PAYLOAD_KEYS.has(key))) return { form: "Unexpected submission field." };
  if (!FORM_KEYS.has(body.form_key) || !body.form_data || typeof body.form_data !== "object" || Array.isArray(body.form_data)) return { form: "Unknown or incomplete form." };
  for (const [key, value] of Object.entries(body.form_data)) {
    if (!FIELD_KEYS.includes(key)) return { form: "Unexpected form field." };
    if (key === "consent" && value !== true) return { consent: "Please confirm we may contact you." };
    if (key !== "consent" && (typeof value !== "string" || value.length > (key === "projectDetails" ? 5000 : 500))) return { form: "Invalid form field." };
  }
  return validateLeadFields(body.form_data, requirementsFor(body.form_key));
}

/** Presence only: field validation and full authorization must still succeed. */
export function hasLeadVerification(body: LeadPayload): boolean {
  return typeof body.captchaToken === "string" && body.captchaToken.trim().length > 0;
}

async function enterpriseAuthorized(token: string, hostname: string): Promise<boolean> {
  if (!token || token === STAGING_SENTINEL || token === "lead-submit" || token.length > 8192) return false;
  const project = process.env.RECAPTCHA_PROJECT_ID;
  const key = process.env.RECAPTCHA_API_KEY;
  if (!project || !key) return false;
  try {
    const response = await fetch(`https://recaptchaenterprise.googleapis.com/v1/projects/${project}/assessments?key=${key}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ event: { token, siteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY, expectedAction: "lead_submit" } }),
    });
    if (!response.ok) return false;
    const assessment = await response.json() as { tokenProperties?: { valid?: boolean; action?: string; hostname?: string }; riskAnalysis?: { score?: number; reasons?: string[] } };
    const properties = assessment.tokenProperties;
    return Boolean(properties?.valid && properties.action === "lead_submit" && properties.hostname?.toLowerCase() === hostname && (assessment.riskAnalysis?.score ?? 0) >= 0.5 && !assessment.riskAnalysis?.reasons?.length);
  } catch { return false; }
}

/**
 * Only a passed reCAPTCHA (or the sanctioned sentinel on a staging host) delivers a lead.
 * The proof-of-work fallback was retired: spam bots solved it, and nearly all
 * the leads it delivered were marked spam in the CRM.
 */
export async function authorizeLead(body: LeadPayload, host: string): Promise<boolean> {
  try {
    if (body.website !== undefined && body.website !== "") return false;
    const mode = captchaMode(host, process.env);
    if (mode === "staging") return stagingTokenAccepted(mode, body.captchaToken);
    return mode === "enterprise" && typeof body.captchaToken === "string" && await enterpriseAuthorized(body.captchaToken, host);
  } catch { return false; }
}

/** Called only for an authorized lead, so every delivered lead is labelled as having passed reCAPTCHA. */
export function upstreamPayload(body: LeadPayload): Record<string, unknown> {
  const formData = Object.fromEntries(FIELD_KEYS.filter((key) => body.form_data[key] !== undefined).map((key) => [key, body.form_data[key]]));
  formData.spamCheck = "Passed reCAPTCHA";
  return { form_key: body.form_key, form_data: formData, customer_id: "b002784f-9543-4362-8814-b7da19078f23", site_id: "f28d515e-437b-4f9b-96c4-bc1a79a3357c", source_provider: "website-tubroconstruction" };
}
