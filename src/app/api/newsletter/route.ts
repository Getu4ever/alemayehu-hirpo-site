import { getFormSpamResponse } from "@/lib/form-protection";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { saveNewsletterSubscriber } from "@/lib/newsletter-store";

type NewsletterSubmission = {
  email?: unknown;
  website?: unknown;
  formStartedAt?: unknown;
  turnstileToken?: unknown;
};

export async function POST(request: Request) {
  let payload: NewsletterSubmission;
  try {
    payload = (await request.json()) as NewsletterSubmission;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const spamResponse = getFormSpamResponse(request, payload, {
    minimumFillTimeMs: 1_500,
    limit: 3,
    windowMs: 60 * 60 * 1_000,
  });
  if (spamResponse) return spamResponse;

  const { email } = payload;

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const turnstile = await verifyTurnstileToken(payload.turnstileToken, request);
  if (turnstile === "unconfigured") {
    return Response.json({ error: "Secure form verification is not configured." }, { status: 503 });
  }
  if (turnstile !== "valid") {
    return Response.json({ error: "Please complete the security check and try again." }, { status: 400 });
  }

  try {
    await saveNewsletterSubscriber(email.trim());
    return Response.json({ success: true });
  } catch (error) {
    console.error("Newsletter subscription failed:", error);
    return Response.json({ error: "Unable to save subscription." }, { status: 503 });
  }
}
