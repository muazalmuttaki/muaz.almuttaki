import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field for spam bots
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: ContactRequestBody;

  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request data." },
      { status: 400 }
    );
  }

  // Honeypot triggered (likely a spam bot)
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "Message sent successfully!" },
      { status: 200 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please fill all fields!" },
      { status: 400 }
    );
  }

  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return NextResponse.json(
      { error: "One or more fields exceed the allowed length." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || gmailUser;

  if (!gmailUser || !gmailPass || !receiverEmail) {
    console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD in environment.");
    return NextResponse.json(
      { error: "Email service is not configured yet." },
      { status: 500 }
    );
  }

  const safeName = sanitizeHeader(name);
  const safeEmail = sanitizeHeader(email);
  const escapedName = escapeHtml(name);
  const escapedEmail = escapeHtml(email);
  const escapedMessage = escapeHtml(message).replace(/\n/g, "<br />");

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: receiverEmail,
      replyTo: {
        name: safeName,
        address: safeEmail,
      },
      subject: `New Portfolio Message from ${safeName}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #0148b9; color: #ffffff; padding: 16px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New Portfolio Message</h2>
          </div>
          <div style="padding: 24px; color: #1f2937; line-height: 1.6;">
            <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapedName}</p>
            <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${escapedEmail}" style="color: #0148b9;">${escapedEmail}</a></p>
            <div style="background-color: #f9fafb; border-left: 4px solid #0148b9; padding: 12px 16px; border-radius: 4px;">
              <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
              <p style="margin: 0;">${escapedMessage}</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { ok: true, message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Failed to send message. Try again." },
      { status: 500 }
    );
  }
}
