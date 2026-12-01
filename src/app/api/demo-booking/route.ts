import {
  createDemoBooking,
  demoBookingSchema,
  DemoBookingConfigurationError,
  updateDemoBookingNotification,
} from "@/lib/demo-booking.server";
import {
  getDemoBookingEmailFailureReason,
  sendDemoBookingNotification,
} from "@/lib/demo-booking-email.server";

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
    const booking = await createDemoBooking(result.data);
    let notificationStatus: "sent" | "failed" = "failed";

    try {
      const notification = await sendDemoBookingNotification(result.data);
      notificationStatus = "sent";

      try {
        await updateDemoBookingNotification(booking.documentId, {
          status: "sent",
          messageId: notification.messageId,
          sentAt: new Date().toISOString(),
        });
      } catch {
        // The booking and email are already complete. Leave the CMS record pending for review.
      }
    } catch (error) {
      try {
        await updateDemoBookingNotification(booking.documentId, {
          status: "failed",
          error: getDemoBookingEmailFailureReason(error),
        });
      } catch {
        // The booking is saved even if the notification status update is unavailable.
      }
    }

    return Response.json({ ok: true, notificationStatus }, { status: 201 });
  } catch (error) {
    if (error instanceof DemoBookingConfigurationError) {
      return Response.json({ ok: false, code: "service_unavailable" }, { status: 503 });
    }

    return Response.json({ ok: false, code: "submission_failed" }, { status: 502 });
  }
}
