"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { contactSchema, type ContactResult } from "@/lib/validation/contact";
import { deliverContactMessage } from "@/lib/contact-delivery";
import { isRateLimited } from "@/lib/rate-limit";

/**
 * Server action for the contact form. Input is re-validated on the server with
 * the same Zod schema the client uses; never trust client-side validation alone.
 */
export async function submitContact(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { status: "invalid", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  // Honeypot filled → pretend success so bots learn nothing.
  if (parsed.data.website) {
    return { status: "success" };
  }

  const requestHeaders = await headers();
  const clientKey =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(`contact:${clientKey}`)) {
    return {
      status: "error",
      message: "Too many messages from your connection. Please wait a few minutes and try again.",
    };
  }

  try {
    await deliverContactMessage(parsed.data);
    return { status: "success" };
  } catch (error) {
    console.error("[contact] delivery failed", error instanceof Error ? error.message : error);
    return { status: "error", message: "We could not send your message right now." };
  }
}
