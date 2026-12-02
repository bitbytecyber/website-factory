import "server-only";
import type { ContactInput } from "@/lib/validation/contact";

/**
 * Delivers a validated contact enquiry.
 *
 * Provider-agnostic by design: set CONTACT_WEBHOOK_URL to any HTTPS endpoint
 * (Slack/Teams workflow, Zapier/Make/n8n, your CRM, a serverless email relay).
 * Without it, enquiries are logged server-side so local development and tests work.
 * Secrets stay server-side: this module is marked `server-only`.
 */
export async function deliverContactMessage(data: ContactInput): Promise<void> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const payload = {
    type: "contact_enquiry",
    receivedAt: new Date().toISOString(),
    name: data.name,
    email: data.email,
    company: data.company || null,
    engagement: data.engagement,
    message: data.message,
  };

  if (!webhookUrl) {
    if (process.env.NODE_ENV === "production" && process.env.CONTACT_REQUIRE_DELIVERY === "true") {
      throw new Error("CONTACT_WEBHOOK_URL is not configured");
    }
    console.info("[contact] CONTACT_WEBHOOK_URL not set — enquiry logged only", {
      email: payload.email,
      engagement: payload.engagement,
    });
    return;
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.CONTACT_WEBHOOK_SECRET) {
    headers.Authorization = `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}`;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Webhook responded with ${response.status}`);
  }
}
