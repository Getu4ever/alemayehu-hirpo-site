import { getFormSpamResponse } from "@/lib/form-protection";
import { verifyTurnstileToken } from "@/lib/turnstile";

const inbox = "info@alemayehuhirpo.com";

type ContactSubmission = {
  name?: unknown;
  email?: unknown;
  inquiryType?: unknown;
  message?: unknown;
  website?: unknown;
  formStartedAt?: unknown;
  turnstileToken?: unknown;
};

function safeText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let payload: ContactSubmission;
  try {
    payload = (await request.json()) as ContactSubmission;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const spamResponse = getFormSpamResponse(request, payload, {
    minimumFillTimeMs: 2_000,
    limit: 6,
    windowMs: 15 * 60 * 1_000,
  });
  if (spamResponse) return spamResponse;

  const name = safeText(payload.name, 120);
  const email = safeText(payload.email, 254);
  const inquiryType = safeText(payload.inquiryType, 100);
  const message = safeText(payload.message, 5000);
  const allowedInquiryTypes = new Set(["booking", "media", "partnership", "collaboration", "fan"]);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !allowedInquiryTypes.has(inquiryType) || !message) {
    return Response.json({ error: "Please provide valid contact details and a message." }, { status: 400 });
  }
  if ((message.match(/https?:\/\//gi) ?? []).length > 3) {
    return Response.json({ error: "Please remove the extra links from your message." }, { status: 400 });
  }

  const turnstile = await verifyTurnstileToken(payload.turnstileToken, request);
  if (turnstile === "unconfigured") {
    return Response.json({ error: "Secure form verification is not configured." }, { status: 503 });
  }
  if (turnstile !== "valid") {
    return Response.json({ error: "Please complete the security check and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  const send = async (
    to: string,
    subject: string,
    text: string,
    replyTo?: string,
    html?: string,
  ) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, text, ...(html ? { html } : {}), ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    if (!response.ok) {
      const error = (await response.json().catch(() => null)) as { message?: string } | null;
      throw new Error(error?.message || `Email provider returned ${response.status}.`);
    }
  };

  try {
    await send(inbox, `[Website enquiry] ${inquiryType} — ${name}`, `Name: ${name}\nEmail: ${email}\nInquiry type: ${inquiryType}\n\n${message}`, email);
    const safeName = name.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
    const acknowledgementText = `Dear ${name},\n\nThank you for contacting Alemayehu Hirpo. We’ve received your ${inquiryType.toLowerCase()} enquiry and our management team will review it and respond as soon as possible.\n\nFor direct assistance:\nPhone: 0952023645\nEmail: info@alemayehuhirpo.com\n\nWarm regards,\nAlemayehu Hirpo Management Team`;
    const acknowledgementHtml = `<!doctype html><html><body style="margin:0;background:#f2f0e9;font-family:Arial,Helvetica,sans-serif;color:#20251f"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f0e9;padding:32px 12px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fff;border:1px solid #ded9c8"><tr><td style="padding:0;background:#0b1710"><div style="padding:34px 38px 28px;background:linear-gradient(135deg,#10251a,#0b1710 62%,#312b0d);border-bottom:4px solid #d5b919"><p style="margin:0 0 10px;color:#e5cc25;font-size:11px;letter-spacing:3px;text-transform:uppercase">ALEMAYEHU HIRPO · OFFICIAL</p><h1 style="margin:0;color:#fffdf4;font-family:Georgia,serif;font-size:30px;font-weight:normal;line-height:1.2">Thank you for reaching out</h1><p style="margin:13px 0 0;color:#d4d8ce;font-size:15px;line-height:1.6">Your message is safely with our management team.</p></div></td></tr><tr><td style="padding:34px 38px 22px"><p style="margin:0 0 16px;font-size:16px">Dear ${safeName},</p><p style="margin:0;color:#50574f;font-size:15px;line-height:1.8">Thank you for contacting Alemayehu Hirpo. We have received your <strong>${inquiryType.replace(/[&<>"']/g, "")}</strong> enquiry. Our team will review your message and get back to you as soon as possible.</p><div style="margin:26px 0;padding:20px 22px;background:#f7f6f0;border-left:3px solid #c9ab13"><p style="margin:0 0 12px;color:#23372b;font-family:Georgia,serif;font-size:18px">Need to reach us?</p><p style="margin:6px 0;color:#454c44;font-size:14px">Phone: <a href="tel:0952023645" style="color:#665700;text-decoration:none;font-weight:bold">0952023645</a></p><p style="margin:6px 0;color:#454c44;font-size:14px">Email: <a href="mailto:info@alemayehuhirpo.com" style="color:#665700;text-decoration:none">info@alemayehuhirpo.com</a></p></div><p style="margin:0;color:#50574f;font-size:15px;line-height:1.8">We appreciate your interest and look forward to speaking with you.</p><p style="margin:24px 0 0;color:#23372b;font-size:14px;line-height:1.7">Warm regards,<br><strong>Alemayehu Hirpo Management Team</strong></p></td></tr><tr><td style="padding:18px 38px;background:#0b1710;color:#b8c0b5;font-size:11px;line-height:1.6">Official enquiries · Addis Ababa, Ethiopia<br><span style="color:#d5b919">Music • Culture • Connection</span></td></tr></table><p style="margin:16px 0 0;color:#777d74;font-size:11px">This is an automatic confirmation that your message was received.</p></td></tr></table></body></html>`;
    try {
      await send(email, "We’ve received your enquiry | Alemayehu Hirpo", acknowledgementText, undefined, acknowledgementHtml);
    } catch (error) {
      // The enquiry is already safely delivered to the team inbox. Do not ask
      // the visitor to resubmit it just because the separate acknowledgement failed.
      console.error("Contact acknowledgement delivery failed:", error);
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return Response.json({ error: "Unable to deliver your enquiry. Please try again later." }, { status: 502 });
  }
}
