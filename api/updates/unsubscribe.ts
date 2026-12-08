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
    return response.status(400).json({ error: "This unsubscribe link is invalid." });
  }

  try {
    const tokenHash = createHash("sha256").update(parsed.data.token).digest("hex");
    await getDatabasePool().query(
      `WITH unsubscribed AS (
         UPDATE email_subscriptions
         SET status = 'unsubscribed',
             unsubscribed_at = NOW(),
             confirmation_token_hash = NULL,
             confirmation_expires_at = NULL,
             updated_at = NOW()
         WHERE unsubscribe_token_hash = $1
           AND status <> 'unsubscribed'
         RETURNING id
       )
       INSERT INTO email_subscription_events
         (subscription_id, event_type, consent_text_version, source)
       SELECT id, 'unsubscribed', 'updates-v1', 'email-unsubscribe'
       FROM unsubscribed`,
      [tokenHash]
    );

    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error(
      "Could not unsubscribe email address.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return response.status(503).json({
      error: "We could not update your subscription. Please try again later.",
    });
  }
}
