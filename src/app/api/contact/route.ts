import { NextResponse } from "next/server";
import { CONTACT_PHONE_DISPLAY } from "@/lib/contact";
import {
  createMailTransporter,
  escapeHtml,
  getEmailConfig,
  getMissingEmailEnvVars,
} from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const missing = getMissingEmailEnvVars();
    if (missing.length > 0) {
      console.error(
        "Contact form: missing environment variables:",
        missing.join(", ")
      );
      return NextResponse.json(
        {
          success: false,
          message:
            process.env.NODE_ENV === "development"
              ? `Email is not configured. Add ${missing.join(", ")} to .env.local (see .env.example).`
              : "Email service is temporarily unavailable. Please use WhatsApp or email us directly.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const { user, to } = getEmailConfig();
    const transporter = createMailTransporter();

    await transporter.verify();

    const adminMailOptions = {
      from: `"DigiSense Lead" <${user}>`,
      to,
      replyTo: email,
      subject: `New Lead: ${name}`,
      text: `New Lead: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `
        <div style="background-color: #f0f4f8; padding: 40px 0; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #193a2e 0%, #2d5a4a 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px;">New Project Inquiry</h1>
              <p style="color: #58cea4; margin: 10px 0 0;">A potential client is reaching out</p>
            </div>
            <div style="padding: 40px;">
              <div style="background: #f8fafc; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
                <p style="margin: 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
              </div>
              <p style="white-space: pre-wrap; line-height: 1.7; color: #334155;">${safeMessage}</p>
            </div>
          </div>
        </div>
      `,
    };

    const userMailOptions = {
      from: `"DigiSense" <${user}>`,
      to: email,
      subject: `We've received your message, ${name}!`,
      text: `Hello ${name},\n\nThank you for reaching out to DigiSense. We have received your inquiry and our team will get back to you within 24 hours.\n\n${message}\n\nBest regards,\nDigiSense Team`,
      html: `
        <div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 40px 0; background: #f8fafc;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden;">
            <div style="background: #193a2e; padding: 36px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 26px;">Thank you, ${safeName}!</h1>
              <p style="color: #58cea4; margin: 12px 0 0;">We've received your message</p>
            </div>
            <div style="padding: 32px; color: #334155; line-height: 1.7;">
              <p>Our team will get back to you within <strong>24 hours</strong>.</p>
              <div style="background: #f1f5f9; border-radius: 12px; padding: 20px; margin: 24px 0;">
                <p style="margin: 0; white-space: pre-wrap;">${safeMessage}</p>
              </div>
              <p style="font-size: 14px; color: #64748b;">
                contact@digisense.tech | ${CONTACT_PHONE_DISPLAY}
              </p>
            </div>
          </div>
        </div>
      `,
    };

    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return NextResponse.json(
      { success: true, message: "Email sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    const err = error as Error & { code?: string; responseCode?: number };
    console.error("Contact form error:", err);

    if (err.message === "EMAIL_NOT_CONFIGURED") {
      return NextResponse.json(
        {
          success: false,
          message:
            "Email is not configured on the server. Please contact us via WhatsApp or email.",
        },
        { status: 503 }
      );
    }

    const isAuthError =
      err.code === "EAUTH" ||
      err.responseCode === 535 ||
      err.message?.toLowerCase().includes("auth");

    const devDetail =
      process.env.NODE_ENV === "development" ? err.message : undefined;

    return NextResponse.json(
      {
        success: false,
        message: isAuthError
          ? "Email login failed. Check EMAIL_USER and EMAIL_PASS in .env.local (use your Hostinger mailbox password)."
          : "Could not send email. Please try WhatsApp or email us directly.",
        ...(devDetail && { detail: devDetail }),
      },
      { status: 500 }
    );
  }
}
