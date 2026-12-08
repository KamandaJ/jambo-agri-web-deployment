import { get } from "@vercel/blob";
import type { IncomingMessage, ServerResponse } from "http";

type StatusRequest = IncomingMessage & {
  method?: string;
};

type StatusResponse = ServerResponse;

function sendJson(response: StatusResponse, statusCode: number, body: unknown) {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(body));
}

function hasBlobConfiguration() {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)
  );
}

export default async function handler(
  request: StatusRequest,
  response: StatusResponse
) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { error: "Method not allowed." });
  }

  if (!hasBlobConfiguration()) {
    return sendJson(response, 503, {
      error: "Weather monitoring storage is not configured.",
    });
  }

  try {
    const blob = await get("weather-monitor/latest.json", {
      access: "private",
      useCache: false,
    });

    if (!blob || blob.statusCode !== 200 || !blob.stream) {
      return sendJson(response, 404, {
        error: "The first scheduled weather check has not completed yet.",
      });
    }

    const snapshot = JSON.parse(await new Response(blob.stream).text());
    return sendJson(response, 200, snapshot);
  } catch (error) {
    console.error("Could not read the latest weather-monitor status.", error);
    return sendJson(response, 502, {
      error: "Weather monitoring status is temporarily unavailable.",
    });
  }
}
