import "server-only";

import { z } from "zod";
import {
  DEMO_DURATION_MINUTES,
  DEMO_INDUSTRY_VALUES,
  DEMO_MAX_PRODUCT_SELECTIONS,
  DEMO_TIME_SLOT_VALUES,
  DEMO_TIME_ZONE,
  getTorontoDateString,
} from "@/lib/demo-booking-config";

const productInterestSchema = z
  .array(z.string().trim().min(1).max(100))
  .min(1)
  .max(DEMO_MAX_PRODUCT_SELECTIONS)
  .refine((values) => new Set(values).size === values.length)
  .refine((values) => values.join(", ").length <= 200);

export const demoBookingSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  company: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(40),
  productInterest: productInterestSchema,
  provinceState: z.string().trim().min(1).max(100),
  industry: z.enum(DEMO_INDUSTRY_VALUES),
  city: z.string().trim().max(150).optional().default(""),
  postalCode: z.string().trim().max(20).optional().default(""),
  primaryUseCase: z.string().trim().min(1).max(500),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((date) => date >= getTorontoDateString()),
  preferredTime: z.enum(DEMO_TIME_SLOT_VALUES),
  message: z.string().trim().max(2000).optional().default(""),
  marketingConsent: z.boolean().default(false),
  website: z.string().max(200).optional().default(""),
});

export type DemoBookingInput = z.infer<typeof demoBookingSchema>;

export class DemoBookingConfigurationError extends Error {}
export class DemoBookingServiceError extends Error {}

const demoBookingResponseSchema = z.object({
  data: z.object({
    documentId: z.string().min(1),
  }),
});

type NotificationUpdate =
  | {
      status: "sent";
      messageId: string;
      sentAt: string;
    }
  | {
      status: "failed";
      error: string;
    };

function getStrapiConfiguration() {
  const strapiUrl = process.env.STRAPI_URL?.replace(/\/$/, "");
  const apiToken = process.env.STRAPI_API_TOKEN;

  if (!strapiUrl || !apiToken) {
    throw new DemoBookingConfigurationError("Demo booking service is not configured.");
  }

  return { apiToken, strapiUrl };
}

export async function createDemoBooking(input: DemoBookingInput) {
  const { apiToken, strapiUrl } = getStrapiConfiguration();

  const response = await fetch(`${strapiUrl}/api/demo-bookings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: {
        firstName: input.firstName,
        lastName: input.lastName,
        company: input.company,
        email: input.email,
        phone: input.phone,
        productInterest: input.productInterest.join(", "),
        provinceState: input.provinceState,
        industry: input.industry,
        city: input.city || null,
        postalCode: input.postalCode || null,
        primaryUseCase: input.primaryUseCase,
        preferredDate: input.preferredDate,
        preferredTime: `${input.preferredTime}:00.000`,
        durationMinutes: DEMO_DURATION_MINUTES,
        timeZone: DEMO_TIME_ZONE,
        message: input.message || null,
        marketingConsent: input.marketingConsent,
        notificationStatus: "pending",
      },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new DemoBookingServiceError("Strapi rejected the demo booking request.");
  }

  const payload: unknown = await response.json();
  const result = demoBookingResponseSchema.safeParse(payload);

  if (!result.success) {
    throw new DemoBookingServiceError("Strapi returned an invalid demo booking response.");
  }

  return result.data.data;
}

export async function updateDemoBookingNotification(
  documentId: string,
  update: NotificationUpdate,
) {
  const { apiToken, strapiUrl } = getStrapiConfiguration();
  const data = update.status === "sent"
    ? {
        notificationStatus: update.status,
        notificationSentAt: update.sentAt,
        notificationMessageId: update.messageId,
        notificationError: null,
      }
    : {
        notificationStatus: update.status,
        notificationSentAt: null,
        notificationMessageId: null,
        notificationError: update.error,
      };

  const response = await fetch(`${strapiUrl}/api/demo-bookings/${documentId}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new DemoBookingServiceError("Strapi rejected the notification status update.");
  }
}
