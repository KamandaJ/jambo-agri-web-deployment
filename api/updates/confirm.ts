import { createHash } from "crypto";
import type { IncomingMessage, ServerResponse } from "http";
import { z } from "zod";
import { getDatabasePool } from "../../server/database";
import { isSameOrigin } from "../../server/request-security";

type TokenRequest = IncomingMessage & {
  body?: unknown;
  headers: IncomingMessage["headers"];
};

type TokenResponse = ServerResponse & {
  status(code: number): TokenResponse;
  json(body: unknown): void;
};

const requestSchema = z.object({ token: z.string().regex(/^[a-f0-9]{64}$/i) });

export default async function handler(
  request: TokenRequest,
  response: TokenResponse
) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  if (!isSameOrigin(request.headers)) {
    return response.status(403).json({ error: "Request origin is not allowed." });
  }

  const parsed = requestSchema.safeParse(request.body);
  if (!parsed.success) {
    return response.status(400).json({ error: "This confirmation link is invalid or expired." });
  }

  try {
    const tokenHash = createHash("sha256").update(parsed.data.token).digest("hex");
    const result = await getDatabasePool().query(
      `WITH candidate AS (
         SELECT id, status
         FROM email_subscriptions
         WHERE confirmation_token_hash = $1
           AND status IN ('pending', 'pending_resubscribe')
           AND confirmation_expires_at > NOW()
         FOR UPDATE
       ),
       confirmed AS (
         UPDATE email_subscriptions AS subscription
         SET status = 'active',
             confirmed_at = NOW(),
             confirmation_token_hash = NULL,
             confirmation_expires_at = NULL,
             updated_at = NOW()
         FROM candidate
         WHERE subscription.id = candidate.id
         RETURNING subscription.id
       ),
       recorded AS (
         INSERT INTO email_subscription_events
           (subscription_id, event_type, consent_text_version, source)
         SELECT
           candidate.id,
           CASE
             WHEN candidate.status = 'pending_resubscribe' THEN 'resubscribed'
             ELSE 'confirmed'
           END,
           'updates-v1',
           'email-confirmation'
         FROM candidate
         INNER JOIN confirmed ON confirmed.id = candidate.id
         RETURNING subscription_id
       )
       SELECT candidate.status AS previous_status
       FROM candidate
       INNER JOIN confirmed ON confirmed.id = candidate.id`,
      [tokenHash]
    );

    if (result.rowCount === 0) {
      return response.status(400).json({
        error: "This confirmation link is invalid, expired, or already used.",
      });
    }

    return response.status(200).json({
      ok: true,
      resubscribed: result.rows[0].previous_status === "pending_resubscribe",
    });
  } catch (error) {
    console.error(
      "Could not confirm email updates subscription.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return response.status(503).json({
      error: "We could not confirm your subscription. Please try again later.",
    });
  }
}
