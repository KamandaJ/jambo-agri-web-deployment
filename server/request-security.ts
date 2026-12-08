import type { IncomingHttpHeaders, IncomingMessage } from "http";

const rateLimitWindowMs = 15 * 60 * 1000;
const maxRateLimitBuckets = 1000;
const requestsByIp = new Map<string, number[]>();

export function firstHeader(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value?.split(",")[0]?.trim();
}

export function isSameOrigin(headers: IncomingHttpHeaders): boolean {
  const origin = firstHeader(headers.origin);
  if (!origin) return false;

  const configuredOrigin = process.env.PUBLIC_SITE_URL;
  if (configuredOrigin) {
    try {
      return origin === new URL(configuredOrigin).origin;
    } catch {
      console.error("PUBLIC_SITE_URL is not a valid URL.");
      return false;
    }
  }

  const host =
    firstHeader(headers["x-forwarded-host"]) ?? firstHeader(headers.host);
  if (!host) return false;

  const protocol =
    firstHeader(headers["x-forwarded-proto"]) ??
    (process.env.NODE_ENV === "production" ? "https" : "http");

  return origin === `${protocol}://${host}`;
}

export function getClientIp(request: IncomingMessage): string {
  return (
    firstHeader(request.headers["x-vercel-forwarded-for"]) ??
    firstHeader(request.headers["x-forwarded-for"]) ??
    request.socket.remoteAddress ??
    "unknown"
  );
}

export function allowRequest(
  bucket: string,
  ip: string,
  now: number,
  maxRequests: number
): boolean {
  const cutoff = now - rateLimitWindowMs;
  const key = `${bucket}:${ip}`;
  const timestamps = (requestsByIp.get(key) ?? []).filter(
    (timestamp) => timestamp > cutoff
  );

  if (timestamps.length >= maxRequests) {
    requestsByIp.set(key, timestamps);
    return false;
  }

  timestamps.push(now);
  requestsByIp.set(key, timestamps);

  if (requestsByIp.size > maxRateLimitBuckets) {
    for (const [currentKey, values] of Array.from(requestsByIp.entries())) {
      if (values.every((timestamp) => timestamp <= cutoff)) {
        requestsByIp.delete(currentKey);
      }
    }
    if (requestsByIp.size > maxRateLimitBuckets) {
      const oldestKey = requestsByIp.keys().next().value;
      if (oldestKey) requestsByIp.delete(oldestKey);
    }
  }

  return true;
}
