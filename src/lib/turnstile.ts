const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const DEVELOPMENT_TEST_SECRET = "1x0000000000000000000000000000000AA";

type SiteverifyResponse = {
  success?: boolean;
  hostname?: string;
};

export type TurnstileResult = "valid" | "invalid" | "unconfigured";

export async function verifyTurnstileToken(
  token: unknown,
  request: Request,
): Promise<TurnstileResult> {
  const secret =
    process.env.TURNSTILE_SECRET_KEY ||
    (process.env.NODE_ENV === "development" ? DEVELOPMENT_TEST_SECRET : "");

  if (!secret) return "unconfigured";
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return "invalid";
  }

  const remoteIp =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        response: token,
        ...(remoteIp ? { remoteip: remoteIp } : {}),
        idempotency_key: crypto.randomUUID(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return "invalid";

    const result = (await response.json()) as SiteverifyResponse;
    if (result.success !== true) return "invalid";

    // Test credentials deliberately return example.com. Production tokens must
    // be bound to the hostname that received this form submission.
    if (process.env.NODE_ENV !== "development") {
      const requestHost = (
        request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? ""
      )
        .split(",")[0]
        .trim()
        .split(":")[0]
        .toLowerCase();
      if (!requestHost || result.hostname?.toLowerCase() !== requestHost) return "invalid";
    }

    return "valid";
  } catch {
    return "invalid";
  }
}
