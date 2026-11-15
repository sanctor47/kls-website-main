import { NextRequest, NextResponse } from 'next/server'

export interface AdmissionsFormData {
  parentName: string
  email: string
  phone: string
  studentAge: string
  currentGrade: string
  intendedGrade: string
  preferredCampus: string
  preferredCurriculum: string
  academicYear: string
  comments: string
}

export interface SubmissionResponse {
  success: boolean
  message: string
  data?: AdmissionsFormData
  error?: string
  timestamp: string
}

export async function POST(request: NextRequest): Promise<NextResponse<SubmissionResponse>> {
  try {
    // Parse the request body
    const body = await request.json()

    // Validate required fields
    const requiredFields = ['parentName', 'email', 'phone', 'studentAge']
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

    // Create the submission object
    const submission: AdmissionsFormData = {
      parentName: (body.parentName || '').trim(),
      email: (body.email || '').trim().toLowerCase(),
      phone: (body.phone || '').trim(),
      studentAge: (body.studentAge || '').trim(),
      currentGrade: (body.currentGrade || '').trim() || 'Not specified',
      intendedGrade: (body.intendedGrade || '').trim() || 'Not specified',
      preferredCampus: (body.preferredCampus || '').trim() || 'Not specified',
      preferredCurriculum: (body.preferredCurriculum || '').trim() || 'Not specified',
      academicYear: (body.academicYear || '').trim() || 'Not specified',
      comments: (body.comments || '').trim() || ''
    }

    // TODO: Here you would typically:
    // 1. Save to database
    // 2. Send confirmation email to parent
    // 3. Send notification to admissions team
    // 4. Log the submission

    // Log the submission (in production, save to database)
    console.log('📧 New Admissions Enquiry:', {
      timestamp: new Date().toISOString(),
      ...submission
    })

    // Simulate sending an email to admissions team
    await sendAdmissionsNotification(submission)

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Your enquiry has been submitted successfully. The admissions team will contact you soon.',
        data: submission,
        timestamp: new Date().toISOString()
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('❌ Error processing admissions enquiry:', error)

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
 * Sends a notification to the admissions team
 * TODO: Implement with your email service (SendGrid, Resend, AWS SES, etc.)
 */
async function sendAdmissionsNotification(submission: AdmissionsFormData): Promise<void> {
  try {
    // TODO: Implement email sending logic
    // Example with SendGrid:
    // const msg = {
    //   to: 'admissions@kls-eg.com',
    //   from: 'noreply@kls-eg.com',
    //   subject: `New Admissions Enquiry from ${submission.parentName}`,
    //   html: generateEmailHTML(submission)
    // }
    // await sgMail.send(msg)

    // For now, just log it
    console.log('📨 Notification email would be sent to admissions team')
  } catch (error) {
    // Log the error but don't fail the form submission
    console.error('Failed to send notification email:', error)
  }
}

/**
 * Helper function to generate HTML email
 * TODO: Customize with your template
 */
function generateEmailHTML(submission: AdmissionsFormData): string {
  return `
    <h2>New Admissions Enquiry</h2>
    <p><strong>Parent/Guardian Name:</strong> ${submission.parentName}</p>
    <p><strong>Email:</strong> ${submission.email}</p>
    <p><strong>Phone:</strong> ${submission.phone}</p>
    <p><strong>Student Age/DOB:</strong> ${submission.studentAge}</p>
    <p><strong>Current Grade:</strong> ${submission.currentGrade}</p>
    <p><strong>Intended Entry Grade:</strong> ${submission.intendedGrade}</p>
    <p><strong>Preferred Campus:</strong> ${submission.preferredCampus}</p>
    <p><strong>Preferred Curriculum:</strong> ${submission.preferredCurriculum}</p>
    <p><strong>Academic Year:</strong> ${submission.academicYear}</p>
    <p><strong>Comments:</strong> ${submission.comments}</p>
    <hr>
    <p>Submitted at: ${new Date().toISOString()}</p>
  `
}
