import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

function isValidPayload(data: unknown): data is ContactPayload {
  if (!data || typeof data !== "object") return false;
  const { name, email, message } = data as Record<string, unknown>;
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    typeof email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    typeof message === "string" &&
    message.trim().length > 0
  );
}

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  if (!isValidPayload(data)) {
    return NextResponse.json({ success: false, error: "Invalid form data." }, { status: 400 });
  }

  const { name, email, message } = data;

  // Currently logged server-side only. To receive these as real emails,
  // add an email provider integration below — see the example using
  // Resend (https://resend.com). Set RESEND_API_KEY in your Vercel
  // project's environment variables (never commit it to the repo).
  console.log("New contact form submission:", { name, email, message });

  // Example Resend integration (requires `npm install resend` and
  // RESEND_API_KEY to be set in the environment):
  //
  // if (process.env.RESEND_API_KEY) {
  //   const { Resend } = await import("resend");
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "Portfolio Contact <onboarding@resend.dev>",
  //     to: "mr.yasirrasool@gmail.com",
  //     subject: `New message from ${name}`,
  //     replyTo: email,
  //     text: message,
  //   });
  // }

  return NextResponse.json({ success: true });
}
