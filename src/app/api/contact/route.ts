import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Create a Nodemailer transporter using Hostinger SMTP settings.
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "smtp.hostinger.com",
      port: Number(process.env.EMAIL_PORT) || 465,
      secure: true, // true for port 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 1. Notification to Business/Admin
    const adminMailOptions = {
      from: `"DigiSense Lead" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo: email,
      subject: `🚀 New Lead: ${name}`,
      text: `New Lead: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `
        <div style="background-color: #f0f4f8; padding: 40px 0; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
            <div style="background: linear-gradient(135deg, #193a2e 0%, #2d5a4a 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">New Project Inquiry</h1>
              <p style="color: #58cea4; margin: 10px 0 0 0; font-size: 16px; font-weight: 500;">A potential client is reaching out</p>
            </div>
            <div style="padding: 40px;">
              <div style="margin-bottom: 30px;">
                <h2 style="font-size: 14px; text-transform: uppercase; color: #94a3b8; letter-spacing: 1px; margin-bottom: 15px;">Contact Information</h2>
                <div style="background: #f8fafc; border-radius: 12px; padding: 20px;">
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 100px;">Name</td>
                      <td style="padding: 8px 0; color: #1e293b; font-size: 15px; font-weight: 600;">${name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Email</td>
                      <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #58cea4; text-decoration: none; font-weight: 600;">${email}</a></td>
                    </tr>
                  </table>
                </div>
              </div>
              <div>
                <h2 style="font-size: 14px; text-transform: uppercase; color: #94a3b8; letter-spacing: 1px; margin-bottom: 15px;">Message Details</h2>
                <div style="background: #ffffff; border-left: 4px solid #58cea4; padding: 20px; border-radius: 0 12px 12px 0; background: #fdfdfd;">
                  <p style="margin: 0; line-height: 1.8; color: #334155; font-size: 15px; white-space: pre-wrap;">${message}</p>
                </div>
              </div>
              <div style="margin-top: 40px; text-align: center;">
                <a href="mailto:${email}" style="background: #193a2e; color: #fff; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block;">Reply to Message</a>
              </div>
            </div>
            <div style="background: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #f1f5f9;">
              <p style="margin: 0; color: #94a3b8; font-size: 12px;">Automated notification from DigiSense Dashboard</p>
            </div>
          </div>
        </div>
      `,
    };

    // 2. Auto-reply to User
    const userMailOptions = {
      from: `"DigiSense" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `We've received your message, ${name}!`,
      text: `Hello ${name},\n\nThank you for reaching out to DigiSense. We have received your inquiry and our team will get back to you within 24 hours.\n\nSummary:\nMessage: ${message}\n\nBest Regards,\nDigiSense Team`,
      html: `
        <div style="background-color: #f8fafc; padding: 40px 0; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.08);">
            <div style="background: linear-gradient(135deg, #193a2e 0%, #112921 100%); padding: 60px 20px; text-align: center;">
              <div style="background: rgba(88, 206, 164, 0.1); width: 80px; height: 80px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 24px;">
                <span style="font-size: 40px;">✨</span>
              </div>
              <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: 700; letter-spacing: -1px;">Thank You!</h1>
              <p style="color: #58cea4; margin: 15px 0 0 0; font-size: 18px; opacity: 0.9;">We've received your message</p>
            </div>
            <div style="padding: 40px; text-align: center;">
              <p style="font-size: 17px; line-height: 1.6; color: #334155; margin-bottom: 30px;">
                Hello <strong>${name}</strong>,<br><br>
                Thank you for reaching out to DigiSense. It's great to connect with you! Our team is already reviewing your inquiry and we'll get back to you within <strong>24 hours</strong>.
              </p>
              
              <div style="background: #f1f5f9; border-radius: 16px; padding: 24px; text-align: left; margin-bottom: 35px;">
                <h3 style="margin-top: 0; font-size: 13px; text-transform: uppercase; color: #64748b; letter-spacing: 1px; margin-bottom: 16px;">Summary of your message</h3>
                <div style="color: #475569; font-size: 15px; font-style: italic; line-height: 1.6;">
                  "${message}"
                </div>
              </div>

              <div style="border-top: 1px solid #f1f5f9; padding-top: 30px;">
                <p style="font-size: 14px; color: #64748b; margin-bottom: 20px;">While you wait, feel free to explore our portfolio</p>
                <a href="https://digisense.tech" style="color: #193a2e; font-weight: 700; text-decoration: none; border: 2px solid #193a2e; padding: 12px 24px; border-radius: 8px; display: inline-block;">Visit Our Website</a>
              </div>
            </div>
            <div style="background: #193a2e; padding: 30px; text-align: center; color: #ffffff;">
              <div style="font-size: 14px; font-weight: 600; margin-bottom: 10px;">The DigiSense Team</div>
              <div style="font-size: 12px; opacity: 0.7;">
                contact@digisense.tech | +92 303 808 7433<br>
                &copy; ${new Date().getFullYear()} DigiSense. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      `,
    };

    // Send the emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return NextResponse.json(
      { success: true, message: "Email sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { success: false, message: "Error sending email." },
      { status: 500 }
    );
  }
}
