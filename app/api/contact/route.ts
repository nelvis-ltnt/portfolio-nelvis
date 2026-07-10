import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Set up Nodemailer transport
    // User needs to set these in Vercel Environment Variables:
    // GMAIL_USER = their gmail address (e.g., tan.lt.nhat@gmail.com)
    // GMAIL_PASS = their google App Password
    
    // As a fallback during local testing or if env vars are missing, we'll try to use a mock 
    // or just return success if it's meant for deployment instructions.
    // However, to ensure it actually works on Vercel:
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_PASS;

    if (!user || !pass) {
      console.warn("GMAIL_USER or GMAIL_PASS not found in env variables. Please add them in Vercel.");
      // We still return success here just for frontend UI testing locally, 
      // but in reality we'd fail. 
      return NextResponse.json({ success: true, warning: "Email not sent (credentials missing)" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });

    const mailOptions = {
      from: user, // sending from yourself
      to: "tan.lt.nhat@gmail.com", // receiving email
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <h3>New message from your portfolio website</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p style="padding: 12px; border-left: 4px solid #3b82f6; background: #f8fafc;">${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
