import { NextRequest, NextResponse } from 'next/server'

export interface ContactFormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  campus?: string
}

export interface ContactSubmissionResponse {
  success: boolean
  message: string
  data?: ContactFormData
  error?: string
  timestamp: string
}

export async function POST(request: NextRequest): Promise<NextResponse<ContactSubmissionResponse>> {
  try {
    // Parse the request body
    const body = await request.json()

    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'subject', 'message']
    const missingFields = requiredFields.filter(field => !body[field])

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: `Missing required fields: ${missingFields.join(', ')}`,
          timestamp: new Date().toISOString()
        },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'Invalid email address format',
          timestamp: new Date().toISOString()
        },
        { status: 400 }
      )
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^[+\d\s\-()]+$/
    if (!phoneRegex.test(body.phone)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'Invalid phone number format',
          timestamp: new Date().toISOString()
        },
        { status: 400 }
      )
    }

    // Validate message length (at least 10 characters)
    if (body.message.trim().length < 10) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'Message must be at least 10 characters long',
          timestamp: new Date().toISOString()
        },
        { status: 400 }
      )
    }

    // Create the submission object
    const submission: ContactFormData = {
      name: (body.name || '').trim(),
      email: (body.email || '').trim().toLowerCase(),
      phone: (body.phone || '').trim(),
      subject: (body.subject || '').trim(),
      message: (body.message || '').trim(),
      campus: (body.campus || 'general').trim()
    }

    // TODO: Here you would typically:
    // 1. Save to database
    // 2. Send confirmation email to visitor
    // 3. Send notification to contact team
    // 4. Log the submission

    // Log the submission (in production, save to database)
    console.log('📧 New Contact Enquiry:', {
      timestamp: new Date().toISOString(),
      ...submission
    })

    // Simulate sending an email to contact team
    await sendContactNotification(submission)

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your enquiry! Our team will contact you soon.',
        data: submission,
        timestamp: new Date().toISOString()
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('❌ Error processing contact enquiry:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while processing your enquiry',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

/**
 * Sends a notification to the contact team
 * TODO: Implement with your email service (SendGrid, Resend, AWS SES, etc.)
 */
async function sendContactNotification(submission: ContactFormData): Promise<void> {
  try {
    // TODO: Implement email sending logic
    // Example with SendGrid:
    // const msg = {
    //   to: 'info@kls-eg.com',
    //   from: 'noreply@kls-eg.com',
    //   subject: `New Contact Enquiry from ${submission.name}`,
    //   html: generateEmailHTML(submission)
    // }
    // await sgMail.send(msg)

    // For now, just log it
    console.log('📨 Notification email would be sent to contact team')
  } catch (error) {
    // Log the error but don't fail the form submission
    console.error('Failed to send notification email:', error)
  }
}

/**
 * Helper function to generate HTML email
 * TODO: Customize with your template
 */
function generateEmailHTML(submission: ContactFormData): string {
  const campusMap: Record<string, string> = {
    'general': 'General Enquiry',
    'abees': 'Main Campus – Abees',
    'sultan': 'Sultan Hussein Campus',
    'mariout': 'King Mariout Campus',
    'international': 'KLS International Campus'
  }

  return `
    <h2>New Contact Enquiry</h2>
    <p><strong>Name:</strong> ${submission.name}</p>
    <p><strong>Email:</strong> ${submission.email}</p>
    <p><strong>Phone:</strong> ${submission.phone}</p>
    <p><strong>Campus:</strong> ${campusMap[submission.campus || 'general']}</p>
    <p><strong>Subject:</strong> ${submission.subject}</p>
    <hr>
    <p><strong>Message:</strong></p>
    <p>${submission.message.replace(/\n/g, '<br>')}</p>
    <hr>
    <p>Submitted at: ${new Date().toISOString()}</p>
  `
}
