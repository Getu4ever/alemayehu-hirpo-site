const inbox = "info@alemayehuhirpo.com";

export async function POST(request: Request) {
  let email: unknown;
  try {
    ({ email } = (await request.json()) as { email?: unknown });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  try {
    const normalizedEmail = email.trim();
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [inbox],
        subject: "New newsletter subscription",
        text: `A visitor subscribed to the Alemayehu Hirpo newsletter.\n\nEmail: ${normalizedEmail}`,
        reply_to: normalizedEmail,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Newsletter delivery failed:", response.status, detail);
      return Response.json({ error: "Unable to submit subscription." }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Newsletter delivery failed:", error);
    return Response.json({ error: "Unable to submit subscription." }, { status: 502 });
  }
}
