import type { IncomingHttpHeaders, IncomingMessage, ServerResponse } from "http";
import { randomUUID } from "crypto";
import { z } from "zod";
import { sendEmail } from "./_lib/emailjs";
import { getDatabasePool } from "../server/database";
import {
  allowRequest,
  getClientIp,
  isSameOrigin,
} from "../server/request-security";

type ContactRequest = IncomingMessage & {
  body?: unknown;
  headers: IncomingHttpHeaders;
};

type ContactResponse = ServerResponse & {
  status(code: number): ContactResponse;
  json(body: unknown): void;
};

const requestSchema = z
  .object({
    submissionKey: z.string().uuid().optional(),
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    message: z.string().trim().min(10).max(3500),
    consent: z.literal(true),
    website: z.string().max(200).optional(),
  })
  .strict();

export default async function handler(
  request: ContactRequest,
  response: ContactResponse
) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const contentLength = Number(request.headers["content-length"] ?? 0);
  if (contentLength > 8_000) {
    return response.status(413).json({ error: "Request is too large." });
  }

  if (!isSameOrigin(request.headers)) {
    return response.status(403).json({ error: "Request origin is not allowed." });
  }

  const parsed = requestSchema.safeParse(request.body);
  if (!parsed.success) {
    return response.status(400).json({ error: "Please check the enquiry details." });
  }

  if (parsed.data.website) {
    return response.status(202).json({ ok: true });
  }

  if (!allowRequest("contact", getClientIp(request), Date.now(), 5)) {
    response.setHeader("Retry-After", "900");
    return response.status(429).json({ error: "Too many requests." });
  }

  const recipientEmail =
    process.env.RECIPIENT_EMAIL || "jamboagrilimited@gmail.com";
  const submissionKey = parsed.data.submissionKey ?? randomUUID();

  let enquiryId: string;
  let notificationStatus: string;
  try {
    const insertResult = await getDatabasePool().query(
      `INSERT INTO enquiries
        (submission_key, name, email, message, consented_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (submission_key) DO NOTHING
       RETURNING id, notification_status`,
      [
        submissionKey,
        parsed.data.name,
        parsed.data.email,
        parsed.data.message,
      ]
    );

    if (insertResult.rows[0]) {
      enquiryId = insertResult.rows[0].id;
      notificationStatus = insertResult.rows[0].notification_status;
    } else {
      const existing = await getDatabasePool().query(
        `SELECT id, notification_status
         FROM enquiries
         WHERE submission_key = $1`,
        [submissionKey]
      );
      if (!existing.rows[0]) {
        throw new Error("Could not retrieve the saved enquiry.");
      }
      enquiryId = existing.rows[0].id;
      notificationStatus = existing.rows[0].notification_status;
      return response.status(200).json({
        ok: true,
        enquiryId,
        notificationSent: notificationStatus === "sent",
        duplicate: true,
      });
    }
  } catch (error) {
    console.error(
      "Could not save contact enquiry.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return response.status(503).json({
      error: "Enquiries are temporarily unavailable. Please try again later.",
    });
  }

  const notification = await sendEmail({
    from_name: parsed.data.name,
    from_email: parsed.data.email,
    message: parsed.data.message,
    to_email: recipientEmail,
  });

  try {
    await getDatabasePool().query(
      `UPDATE enquiries
       SET notification_status = $1,
           notification_attempts = notification_attempts + $2,
           updated_at = NOW()
       WHERE id = $3`,
      [notification.sent ? "sent" : "failed", notification.attempts, enquiryId]
    );
  } catch (error) {
    console.error(
      "Could not update contact enquiry delivery status.",
      error instanceof Error ? error.name : "Unknown error"
    );
  }

  if (!notification.sent) {
    console.error("Contact enquiry is saved but the team email was not sent.");
    return response.status(202).json({
      ok: true,
      enquiryId,
      notificationSent: false,
    });
  }

  const confirmationTemplateId = process.env.EMAILJS_CONFIRMATION_TEMPLATE_ID;
  let confirmationSent: boolean | null = null;

  if (confirmationTemplateId) {
    const confirmation = await sendEmail(
      {
        from_name: "Jambo Agri Ltd.",
        from_email: recipientEmail,
        message:
          "Thank you for contacting Jambo Agri Ltd. We have received your enquiry and our team will follow up by email.",
        to_email: parsed.data.email,
      },
      confirmationTemplateId,
      { maxAttempts: 1, timeoutMs: 2000 }
    );
    confirmationSent = confirmation.sent;
    if (!confirmation.sent) {
      console.error("Could not send the customer enquiry confirmation.");
    }
  }

  return response.status(200).json({
    ok: true,
    enquiryId,
    notificationSent: true,
    confirmationSent,
  });
}
