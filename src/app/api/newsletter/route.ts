import { saveNewsletterSubscriber } from "@/lib/newsletter-store";

type NewsletterSubmission = {
  email?: unknown;
};

export async function POST(request: Request) {
  let payload: NewsletterSubmission;
  try {
    payload = (await request.json()) as NewsletterSubmission;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { email } = payload;

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    await saveNewsletterSubscriber(email.trim());
    return Response.json({ success: true });
  } catch (error) {
    console.error("Newsletter subscription failed:", error);
    return Response.json({ error: "Unable to save subscription." }, { status: 503 });
  }
}
