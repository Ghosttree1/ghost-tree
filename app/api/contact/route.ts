import { NextResponse } from "next/server";

/**
 * ============================================================================
 *  CONTACT FORM HANDLER  (stub — ready to connect to email)
 * ============================================================================
 *  Right now this validates the submission and returns success WITHOUT sending
 *  an email anywhere. To start receiving messages, connect an email service:
 *
 *    OPTION A — Resend (https://resend.com):
 *      1. npm i resend
 *      2. Add RESEND_API_KEY to your environment (.env.local)
 *      3. Uncomment the Resend block below and set the to/from addresses.
 *
 *    OPTION B — SMTP (Nodemailer), a form service (Formspree), etc.
 *
 *  The same pattern is reused for the future pickup-order submissions.
 * ============================================================================
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 },
      );
    }

    // --- Connect your email service here -------------------------------
    // Example (Resend):
    //   const { Resend } = await import("resend");
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: "website@ghosttreefeed.com",
    //     to: "info@ghosttreefeed.com",
    //     subject: `New inquiry from ${name}`,
    //     text: `Name: ${name}\nEmail: ${email}\nPhone: ${body.phone ?? ""}\n` +
    //           `Looking for: ${body.lookingFor ?? ""}\n\n${message}`,
    //   });
    // -------------------------------------------------------------------

    // For now, log server-side so nothing is lost during development.
    console.log("[contact] new submission:", { name, email });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }
}
