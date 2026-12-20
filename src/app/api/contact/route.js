import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_TO_EMAIL = "codethadam@gmail.com";

function stripHeaderBreaks(value) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot check: silently accept if bot filled hidden field
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Your enquiry has been received.",
      });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const projectType = typeof body.projectType === "string" ? body.projectType.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const budget = typeof body.budget === "string" ? body.budget.trim() : "";

    const errors = {};
    if (name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
    if (!emailRegex.test(email)) errors.email = "Please enter a valid email address.";
    if (!projectType) errors.projectType = "Please select a project type.";
    if (description.length < 20) {
      errors.description = "Please provide at least 20 characters describing your project.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          message: `SMTP credentials are not configured yet (set SMTP_USER and SMTP_PASS in .env.local). Please email ${toEmail} directly using the link below.`,
        },
        { status: 503 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure = process.env.SMTP_SECURE !== "false";

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeSubject = `New Project Enquiry: ${stripHeaderBreaks(projectType)} — ${stripHeaderBreaks(name)}`;

    await transporter.sendMail({
      from: `"CodeThadam Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: stripHeaderBreaks(email),
      subject: safeSubject,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `Project Type: ${projectType}`,
        `Estimated Budget: ${budget || "Not specified"}`,
        "",
        "Project Description:",
        description,
      ].join("\n"),
    });

    return NextResponse.json({
      ok: true,
      message: "Your enquiry has been sent. We will respond shortly.",
    });
  } catch (error) {
    console.error("Contact SMTP error:", error);
    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
    return NextResponse.json(
      {
        ok: false,
        message: `Unable to send your enquiry right now. Please email ${toEmail} directly.`,
      },
      { status: 500 }
    );
  }
}
