import "server-only";

import { z } from "zod";
import {
  DEMO_DURATION_MINUTES,
  DEMO_TIME_SLOT_VALUES,
  DEMO_TIME_ZONE,
  getTorontoDateString,
} from "@/lib/demo-booking-config";

export const demoBookingSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  company: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(40),
  productInterest: z.string().trim().min(1).max(200),
  provinceState: z.string().trim().min(1).max(100),
  industry: z.string().trim().min(1).max(150),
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

export async function createDemoBooking(input: DemoBookingInput) {
  const strapiUrl = process.env.STRAPI_URL?.replace(/\/$/, "");
  const apiToken = process.env.STRAPI_API_TOKEN;

  if (!strapiUrl || !apiToken) {
    throw new DemoBookingConfigurationError("Demo booking service is not configured.");
  }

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
        productInterest: input.productInterest,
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
      },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new DemoBookingServiceError("Strapi rejected the demo booking request.");
  }
}
