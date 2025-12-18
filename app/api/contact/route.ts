import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] 📧 Contact API called")

    const { name, email, message } = await request.json()
    console.log("[v0] 📝 Form data received:", { name, email, messageLength: message?.length })

    if (!name || !email || !message) {
      console.log("[v0] ❌ Missing required fields")
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      console.log("[v0] ❌ Invalid email format:", email)
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    const gmailUser = process.env.GMAIL_USER
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD

    console.log("[v0] 🔑 Environment variables check:", {
      gmailUser: gmailUser ? "✅ Set" : "❌ Missing",
      gmailAppPassword: gmailAppPassword ? "✅ Set" : "❌ Missing",
    })

    if (!gmailUser || !gmailAppPassword) {
      console.log("[v0] ⚠️ Running in development mode - no email sent")
      return NextResponse.json(
        {
          success: true,
          message: "Message received! Configure GMAIL_USER and GMAIL_APP_PASSWORD in production.",
        },
        { status: 200 },
      )
    }

    console.log("[v0] 📮 Creating nodemailer transporter...")
    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    })

    console.log("[v0] 📤 Attempting to send email...")
    const info = await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: "augus32132@gmail.com",
      replyTo: email,
      subject: `Portfolio Contact from ${name}`,
      text: `New Contact Form Submission\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nReply to: ${email}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h2 style="color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
          </div>
          <div style="margin: 20px 0;">
            <h3 style="color: #555;">Message:</h3>
            <p style="background: #f5f5f5; padding: 15px; border-left: 4px solid #4F46E5; margin: 10px 0;">
              ${message.replace(/\n/g, "<br>")}
            </p>
          </div>
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>Reply to: <a href="mailto:${email}">${email}</a></p>
          </div>
        </div>
      `,
    })

    console.log("[v0] ✅ Email sent successfully!", { messageId: info.messageId })

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully! I'll get back to you soon.",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] ❌ Error sending email:", error)
    console.error("[v0] Error details:", {
      name: error instanceof Error ? error.name : "Unknown",
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : "No stack trace",
    })

    return NextResponse.json(
      {
        error: "Failed to send message. Please try again later.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
