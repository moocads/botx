import "server-only";

import { z } from "zod";
import {
  DEMO_DURATION_MINUTES,
  DEMO_TIME_ZONE,
} from "@/lib/demo-booking-config";
import type { DemoBookingInput } from "@/lib/demo-booking.server";

const CLOUDFLARE_EMAIL_API_URL = "https://api.cloudflare.com/client/v4/accounts";
const DEFAULT_FROM_NAME = "BotX Robotics";

const emailAddressSchema = z.string().trim().email();
const cloudflareEmailResponseSchema = z.object({
  success: z.boolean(),
  result: z.object({
    message_id: z.string().min(1),
    delivered: z.array(z.string()),
    permanent_bounces: z.array(z.string()),
    queued: z.array(z.string()),
    suppressed_recipients: z.array(z.string()),
  }).nullable(),
});

export class DemoBookingEmailConfigurationError extends Error {}
export class DemoBookingEmailServiceError extends Error {}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getEmailConfiguration() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_EMAIL_API_TOKEN?.trim();
  const fromEmailResult = emailAddressSchema.safeParse(process.env.BOOKING_FROM_EMAIL);
  const toEmailsResult = z.array(emailAddressSchema).min(1).safeParse(
    process.env.BOOKING_TO_EMAIL
      ?.split(",")
      .map((email) => email.trim())
      .filter(Boolean),
  );
  const fromName = process.env.BOOKING_FROM_NAME?.trim() || DEFAULT_FROM_NAME;

  if (!accountId || !apiToken || !fromEmailResult.success || !toEmailsResult.success) {
    throw new DemoBookingEmailConfigurationError("Cloudflare email service is not configured.");
  }

  return {
    accountId,
    apiToken,
    fromEmail: fromEmailResult.data,
    fromName,
    toEmails: toEmailsResult.data,
  };
}

function buildNotificationContent(input: DemoBookingInput) {
  const productInterest = input.productInterest.join(", ");
  const fields = [
    ["Name", `${input.firstName} ${input.lastName}`],
    ["Email", input.email],
    ["Phone", input.phone],
    ["Company", input.company],
    ["Product of interest", productInterest],
    ["Industry", input.industry],
    ["Province / State", input.provinceState],
    ["City", input.city || "Not provided"],
    ["Postal code", input.postalCode || "Not provided"],
    ["Primary use case", input.primaryUseCase],
    ["Preferred date", input.preferredDate],
    ["Preferred time", `${input.preferredTime} (${DEMO_TIME_ZONE})`],
    ["Demo duration", `${DEMO_DURATION_MINUTES / 60} hours`],
    ["Additional information", input.message || "Not provided"],
    ["Marketing consent", input.marketingConsent ? "Yes" : "No"],
  ] as const;

  const text = [
    "A new demo booking has been submitted.",
    "",
    ...fields.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const rows = fields.map(([label, value]) => `
    <tr>
      <th align="left" style="padding:8px 12px;border-bottom:1px solid #e5e7eb;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</th>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap;">${escapeHtml(value)}</td>
    </tr>`).join("");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#111827;line-height:1.5;">
      <h1 style="font-size:24px;margin:0 0 16px;">New BOTX demo booking</h1>
      <p style="margin:0 0 16px;">A new demo booking has been submitted through the BOTX website.</p>
      <table style="border-collapse:collapse;width:100%;max-width:720px;">${rows}
      </table>
    </div>`;

  return { html, text };
}

export function getDemoBookingEmailFailureReason(error: unknown) {
  if (error instanceof DemoBookingEmailConfigurationError) {
    return "cloudflare_email_not_configured";
  }

  if (error instanceof DemoBookingEmailServiceError) {
    return error.message;
  }

  return "cloudflare_email_unknown_error";
}

export async function sendDemoBookingNotification(input: DemoBookingInput) {
  const { accountId, apiToken, fromEmail, fromName, toEmails } = getEmailConfiguration();
  const { html, text } = buildNotificationContent(input);
  let response: Response;

  try {
    response = await fetch(`${CLOUDFLARE_EMAIL_API_URL}/${accountId}/email/sending/send`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: toEmails,
        from: { address: fromEmail, name: fromName },
        reply_to: { address: input.email, name: `${input.firstName} ${input.lastName}` },
        subject: `New BOTX demo booking: ${input.productInterest.join(", ")} — ${input.preferredDate}`,
        html,
        text,
      }),
      cache: "no-store",
    });
  } catch {
    throw new DemoBookingEmailServiceError("cloudflare_email_network_error");
  }

  if (!response.ok) {
    throw new DemoBookingEmailServiceError(`cloudflare_email_http_${response.status}`);
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new DemoBookingEmailServiceError("cloudflare_email_invalid_response");
  }

  const result = cloudflareEmailResponseSchema.safeParse(payload);
  if (!result.success || !result.data.success || !result.data.result) {
    throw new DemoBookingEmailServiceError("cloudflare_email_invalid_response");
  }

  if (
    result.data.result.permanent_bounces.length > 0
    || result.data.result.suppressed_recipients.length > 0
    || (result.data.result.delivered.length === 0 && result.data.result.queued.length === 0)
  ) {
    throw new DemoBookingEmailServiceError("cloudflare_email_not_accepted");
  }

  return { messageId: result.data.result.message_id };
}
