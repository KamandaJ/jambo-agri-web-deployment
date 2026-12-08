import { createHash, randomBytes } from "crypto";
import type { IncomingMessage, ServerResponse } from "http";
import { z } from "zod";
import { sendEmail } from "./_lib/emailjs";
import { getDatabasePool } from "../server/database";
import {
  allowRequest,
  getClientIp,
  isSameOrigin,
} from "../server/request-security";

type UpdatesRequest = IncomingMessage & {
  body?: unknown;
  headers: IncomingMessage["headers"];
};

type UpdatesResponse = ServerResponse & {
  status(code: number): UpdatesResponse;
  json(body: unknown): void;
};

const requestSchema = z
  .object({
    email: z.string().trim().email().max(254),
    consent: z.literal(true),
    website: z.string().max(200).optional(),
  })
  .strict();

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function getPublicSiteUrl() {
  const value = process.env.PUBLIC_SITE_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    if (process.env.NODE_ENV === "production" && url.protocol !== "https:") {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

export default async function handler(
  request: UpdatesRequest,
  response: UpdatesResponse
) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const contentLength = Number(request.headers["content-length"] ?? 0);
  if (contentLength > 2_000) {
    return response.status(413).json({ error: "Request is too large." });
  }

  if (!isSameOrigin(request.headers)) {
    return response.status(403).json({ error: "Request origin is not allowed." });
  }

  const parsed = requestSchema.safeParse(request.body);
  if (!parsed.success) {
    return response.status(400).json({ error: "Please enter an email and confirm consent." });
  }

  if (parsed.data.website) {
    return response.status(202).json({ ok: true });
  }

  const publicSiteUrl = getPublicSiteUrl();
  const confirmationTemplateId = process.env.EMAILJS_UPDATES_TEMPLATE_ID;
  if (!confirmationTemplateId || !publicSiteUrl) {
    console.error("Email updates confirmation is missing required configuration.");
    return response.status(503).json({
      error: "Email updates are temporarily unavailable.",
    });
  }

  if (!allowRequest("updates", getClientIp(request), Date.now(), 3)) {
    response.setHeader("Retry-After", "900");
    return response.status(429).json({ error: "Too many requests." });
  }

  const email = parsed.data.email.toLowerCase();
  const confirmationToken = randomBytes(32).toString("hex");
  const unsubscribeToken = randomBytes(32).toString("hex");
  const confirmationUrl = new URL("/updates/confirm", publicSiteUrl);
  confirmationUrl.searchParams.set("token", confirmationToken);
  const unsubscribeUrl = new URL("/updates/unsubscribe", publicSiteUrl);
  unsubscribeUrl.searchParams.set("token", unsubscribeToken);

  try {
    const result = await getDatabasePool().query(
      `WITH upserted AS (
         INSERT INTO email_subscriptions
           (email, status, consent_text_version, consent_source, consented_at,
            confirmation_token_hash, confirmation_expires_at,
            unsubscribe_token_hash, updated_at)
         VALUES ($1, 'pending', 'updates-v1', 'contact-page', NOW(), $2,
                 NOW() + INTERVAL '24 hours', $3, NOW())
         ON CONFLICT (email) DO UPDATE SET
           status = CASE
             WHEN email_subscriptions.status = 'active' THEN 'active'
             WHEN email_subscriptions.status IN
               ('unsubscribed', 'pending_resubscribe')
               THEN 'pending_resubscribe'
             ELSE 'pending'
           END,
           consent_text_version = CASE
             WHEN email_subscriptions.status = 'active'
               THEN email_subscriptions.consent_text_version
             ELSE EXCLUDED.consent_text_version
           END,
           consent_source = CASE
             WHEN email_subscriptions.status = 'active'
               THEN email_subscriptions.consent_source
             ELSE EXCLUDED.consent_source
           END,
           consented_at = CASE
             WHEN email_subscriptions.status = 'active'
               THEN email_subscriptions.consented_at
             ELSE NOW()
           END,
           confirmed_at = CASE
             WHEN email_subscriptions.status = 'active'
               THEN email_subscriptions.confirmed_at
             ELSE NULL
           END,
           unsubscribed_at = NULL,
           confirmation_token_hash = CASE
             WHEN email_subscriptions.status = 'active'
               THEN email_subscriptions.confirmation_token_hash
             ELSE EXCLUDED.confirmation_token_hash
           END,
           confirmation_expires_at = CASE
             WHEN email_subscriptions.status = 'active'
               THEN email_subscriptions.confirmation_expires_at
             ELSE EXCLUDED.confirmation_expires_at
           END,
           unsubscribe_token_hash = CASE
             WHEN email_subscriptions.status = 'active'
               THEN email_subscriptions.unsubscribe_token_hash
             ELSE EXCLUDED.unsubscribe_token_hash
           END,
           updated_at = NOW()
         RETURNING id, status
       ),
       consent_event AS (
         INSERT INTO email_subscription_events
           (subscription_id, event_type, consent_text_version, source)
         SELECT
           id,
           CASE
             WHEN status = 'pending_resubscribe' THEN 'resubscribe_requested'
             ELSE 'consent_requested'
           END,
           'updates-v1',
           'contact-page'
         FROM upserted
         WHERE status <> 'active'
         RETURNING id
       )
       SELECT id, status FROM upserted`,
      [email, hashToken(confirmationToken), hashToken(unsubscribeToken)]
    );

    if (!result.rows[0]) {
      throw new Error("Could not retrieve the email subscription.");
    }

    if (result.rows[0]?.status === "active") {
      return response.status(202).json({ ok: true });
    }
  } catch (error) {
    console.error(
      "Could not save email update consent.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return response.status(503).json({
      error: "Email updates are temporarily unavailable.",
    });
  }

  const recipientEmail =
    process.env.RECIPIENT_EMAIL || "jamboagrilimited@gmail.com";
  const confirmation = await sendEmail(
    {
      from_name: "Jambo Agri Ltd.",
      from_email: recipientEmail,
      to_email: email,
      message:
        "Confirm your request to receive occasional crop and seasonal planning updates. Your subscription will not start until you confirm.",
      confirmation_url: confirmationUrl.toString(),
      unsubscribe_url: unsubscribeUrl.toString(),
    },
    confirmationTemplateId,
    { maxAttempts: 1, timeoutMs: 3000 }
  );

  if (!confirmation.sent) {
    console.error("Could not send the email updates confirmation.");
    return response.status(502).json({
      error: "We could not send the confirmation email. Please try again later.",
    });
  }

  return response.status(202).json({ ok: true });
}
