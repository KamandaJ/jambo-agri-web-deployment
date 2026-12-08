import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { afterEach, describe, it } from "node:test";
import type { IncomingHttpHeaders } from "node:http";
import {
  allowRequest,
  isSameOrigin,
} from "../server/request-security";

const originalPublicSiteUrl = process.env.PUBLIC_SITE_URL;

afterEach(() => {
  if (originalPublicSiteUrl === undefined) {
    delete process.env.PUBLIC_SITE_URL;
  } else {
    process.env.PUBLIC_SITE_URL = originalPublicSiteUrl;
  }
});

describe("same-origin validation", () => {
  it("accepts only the configured site origin", () => {
    process.env.PUBLIC_SITE_URL = "https://jamboagri.example";
    const allowedHeaders: IncomingHttpHeaders = {
      origin: "https://jamboagri.example",
      host: "jamboagri.example",
    };
    const rejectedHeaders: IncomingHttpHeaders = {
      origin: "https://attacker.example",
      host: "jamboagri.example",
    };

    assert.equal(isSameOrigin(allowedHeaders), true);
    assert.equal(isSameOrigin(rejectedHeaders), false);
  });
});

describe("request rate limiting", () => {
  it("blocks requests above the bucket limit and resets after the window", () => {
    const bucket = "test";
    const ip = `test-${randomUUID()}`;
    const now = Date.now();

    assert.equal(allowRequest(bucket, ip, now, 2), true);
    assert.equal(allowRequest(bucket, ip, now + 1, 2), true);
    assert.equal(allowRequest(bucket, ip, now + 2, 2), false);
    assert.equal(allowRequest(bucket, ip, now + 15 * 60 * 1000 + 1, 2), true);
  });
});
