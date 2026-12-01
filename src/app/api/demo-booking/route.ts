import {
  createDemoBooking,
  demoBookingSchema,
  DemoBookingConfigurationError,
} from "@/lib/demo-booking.server";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, code: "invalid_request" }, { status: 400 });
  }

  const result = demoBookingSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ ok: false, code: "invalid_fields" }, { status: 400 });
  }

  if (result.data.website) {
    return Response.json({ ok: true }, { status: 201 });
  }

  try {
    await createDemoBooking(result.data);
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof DemoBookingConfigurationError) {
      return Response.json({ ok: false, code: "service_unavailable" }, { status: 503 });
    }

    return Response.json({ ok: false, code: "submission_failed" }, { status: 502 });
  }
}
