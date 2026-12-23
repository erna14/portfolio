import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8_192;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 4_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactBody = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
};

function json(status: number, body: { success?: true; error?: string }) {
  return NextResponse.json(body, { status });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json(415, { error: "Unsupported request format." });
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return json(413, { error: "Request is too large." });
  }

  let body: ContactBody;
  try {
    body = JSON.parse(rawBody) as ContactBody;
  } catch {
    return json(400, { error: "Invalid request." });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json(400, { error: "Invalid request." });
  }

  // Hidden field used to catch simple bots. Pretend success so they learn nothing.
  if (readString(body.company)) {
    return json(200, { success: true });
  }

  const name = readString(body.name);
  const email = readString(body.email);
  const message = readString(body.message);

  if (!name || !email || !message) {
    return json(400, { error: "Missing required fields." });
  }

  if (
    name.length > MAX_NAME_LENGTH ||
    email.length > MAX_EMAIL_LENGTH ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return json(400, { error: "One or more fields are too long." });
  }

  if (!EMAIL_PATTERN.test(email)) {
    return json(400, { error: "Invalid email address." });
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    console.error("Contact email is not configured.");
    return json(500, { error: "Failed to send message. Please try again later." });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${emailUser}>`,
      to: emailUser,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
      `,
    });

    return json(200, { success: true });
  } catch (error) {
    console.error("Error sending contact email:", error);
    return json(500, { error: "Failed to send message. Please try again later." });
  }
}
