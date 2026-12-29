import { assertAdminAuthorized } from "@/lib/admin-auth";
import { deleteNewsletterSubscriber, listNewsletterSubscribers } from "@/lib/newsletter-store";

export async function GET(request: Request) {
  try {
    assertAdminAuthorized(request);
    const subscribers = await listNewsletterSubscribers();
    return Response.json({ subscribers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to load newsletter subscribers.";
    const status = message === "Unauthorized" ? 401 : 500;
    return Response.json({ error: message }, { status });
  }
}

export async function DELETE(request: Request) {
  try {
    assertAdminAuthorized(request);
    const payload = (await request.json()) as { email?: unknown };
    if (typeof payload.email !== "string" || !payload.email.trim()) {
      return Response.json({ error: "A subscriber email is required." }, { status: 400 });
    }
    const deleted = await deleteNewsletterSubscriber(payload.email);
    return Response.json({ success: true, deleted });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to remove subscriber.";
    const status = message === "Unauthorized" ? 401 : 500;
    return Response.json({ error: message }, { status });
  }
}
