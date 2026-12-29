type ProtectedForm = {
  website?: unknown;
  formStartedAt?: unknown;
};

type RateLimit = {
  count: number;
  resetAt: number;
};

const attempts = new Map<string, RateLimit>();
const MAX_TRACKED_KEYS = 10_000;

/**
 * Lightweight per-instance throttling. On Vercel this limits bursts handled by
 * the same function instance; the honeypot and timing checks also discard the
 * common bot submissions that would otherwise trigger emails.
 */
export function getFormSpamResponse(
  request: Request,
  form: ProtectedForm,
  options: { minimumFillTimeMs: number; limit: number; windowMs: number },
): Response | null {
  const honeypot = typeof form.website === "string" ? form.website.trim() : "";
  const startedAt = typeof form.formStartedAt === "number" ? form.formStartedAt : 0;
  const elapsed = Date.now() - startedAt;

  // Return the same success response as a real submission so bots don't learn
  // which check caught them. The caller must not send email in this case.
  if (honeypot || !startedAt || elapsed < options.minimumFillTimeMs) {
    return Response.json({ success: true });
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return Response.json({ error: "Invalid request origin." }, { status: 403 });
      }
    } catch {
      return Response.json({ error: "Invalid request origin." }, { status: 403 });
    }
  }

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!ip) return null;

  const now = Date.now();
  const key = `${new URL(request.url).pathname}:${ip}`;
  const current = attempts.get(key);
  if (current && current.resetAt > now) {
    if (current.count >= options.limit) {
      return Response.json(
        { error: "Please wait a little before trying again." },
        { status: 429, headers: { "Retry-After": String(Math.ceil((current.resetAt - now) / 1000)) } },
      );
    }
    current.count += 1;
  } else {
    if (attempts.size >= MAX_TRACKED_KEYS) {
      for (const [storedKey, value] of attempts) {
        if (value.resetAt <= now) attempts.delete(storedKey);
      }
      if (attempts.size >= MAX_TRACKED_KEYS) attempts.clear();
    }
    attempts.set(key, { count: 1, resetAt: now + options.windowMs });
  }

  return null;
}
