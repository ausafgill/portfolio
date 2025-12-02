import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Email configuration - using environment variables
const createTransporter = () => {
  // If email credentials are not configured, return null for placeholder mode
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

// Placeholder function for when email is not configured
const sendEmailPlaceholder = async (data: { name: string; email: string; message: string }) => {
  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 1000))
  
  // In production, you might want to log this or store in a database
  console.log('📧 Email would be sent:', {
    to: process.env.CONTACT_EMAIL || 'your-email@example.com',
    from: data.email,
    subject: `Contact Form: ${data.name}`,
    message: data.message,
  })
  
  return { success: true, messageId: `placeholder-${Date.now()}` }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Check if email is configured
    const transporter = createTransporter()
    
    if (transporter) {
      // Send email using Nodemailer
      const mailOptions = {
        from: `"${name}" <${process.env.SMTP_USER}>`,
        replyTo: email,
        to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
        subject: `Contact Form: ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">New Contact Form Submission</h2>
            <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap; margin-top: 10px;">${message}</p>
            </div>
            <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
              This email was sent from your portfolio contact form.
            </p>
          </div>
        `,
        text: `
          New Contact Form Submission
          
          Name: ${name}
          Email: ${email}
          
          Message:
          ${message}
        `,
      }

      const info = await transporter.sendMail(mailOptions)
      return NextResponse.json(
        { 
          success: true, 
          message: 'Email sent successfully',
          messageId: info.messageId 
        },
        { status: 200 }
      )
    } else {
      // Use placeholder function
      const result = await sendEmailPlaceholder({ name, email, message })
      return NextResponse.json(
        { 
          success: true, 
          message: 'Message received (email not configured - check console)',
          messageId: result.messageId 
        },
        { status: 200 }
      )
    }
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { 
        error: 'Failed to send message. Please try again later.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

