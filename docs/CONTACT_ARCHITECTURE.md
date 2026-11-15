# Contact Us Page - Architecture Diagram

## Project Structure

```
kls-test/
├── app/
│   ├── contact/
│   │   └── page.tsx                          (220 lines - Contact page component)
│   │       ├── Hero Section
│   │       ├── Contact Form
│   │       │   ├── Name field
│   │       │   ├── Email field
│   │       │   ├── Phone field
│   │       │   ├── Campus selector
│   │       │   ├── Subject field
│   │       │   └── Message field
│   │       ├── Contact Info Panel
│   │       ├── Campuses Section
│   │       ├── Map Links Section
│   │       ├── Social Media Section
│   │       └── Footer
│   │
│   └── api/
│       └── contact/
│           └── submit/
│               └── route.ts                  (180 lines - API endpoint)
│                   ├── POST handler
│                   ├── Validation logic
│                   ├── Error handling
│                   └── Notification system
│
└── Documentation/
    ├── CONTACT_PAGE_DOCUMENTATION.md
    ├── CONTACT_API_TESTING.md
    ├── CONTACT_PAGE_SUMMARY.md
    └── CONTACT_QUICK_REFERENCE.md
```

---

## Data Flow

```
┌─────────────────────────────────────────────────────────┐
│ User visits /contact page                               │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│ Contact Form Displayed                                  │
│ - Shows 4 form fields + optional campus selector        │
│ - All fields have client-side validation               │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│ User Fills Form & Clicks Submit                        │
│ - Form data collected from input fields                 │
│ - Loading state activated                              │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│ Client-Side Validation                                 │
│ - Checks required fields                               │
│ - Validates email format                               │
│ - Validates phone format                               │
│ - Checks message length (10+ chars)                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
        ┌────────────┴─────────────┐
        │                          │
        ▼                          ▼
   ❌ Invalid              ✅ Valid
   Show error msg    POST to /api/contact/submit
        │                          │
        │                          ▼
        │              ┌──────────────────────────┐
        │              │ Server-Side Validation   │
        │              │ - Re-validate all fields │
        │              │ - Check patterns         │
        │              │ - Prevent spam           │
        │              └────────┬─────────────────┘
        │                       │
        │          ┌────────────┴─────────────┐
        │          │                          │
        │          ▼                          ▼
        │      ❌ Invalid            ✅ Valid
        │      Return 400            Process submission
        │      Error response              │
        │          │                       ▼
        │          │        ┌──────────────────────────┐
        │          │        │ Log Submission           │
        │          │        │ Send notification email  │
        │          │        │ (placeholder for now)    │
        │          │        └────────┬─────────────────┘
        │          │                 │
        │          │                 ▼
        │          │        ┌──────────────────────────┐
        │          │        │ Return Success Response  │
        │          │        │ Status: 200 OK           │
        │          │        └────────┬─────────────────┘
        │          │                 │
        └─────────┬┴─────────────────┴───────────────┐
                  │                                   │
                  ▼                                   ▼
        ┌─────────────────────┐        ┌─────────────────────┐
        │ Show Error Message  │        │ Show Success Message│
        │ Form stays filled   │        │ Clear form          │
        │ User can retry      │        │ User notified       │
        └─────────────────────┘        └─────────────────────┘
```

---

## Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    ContactPage Component                     │
│                      (app/contact/page.tsx)                  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ State Management                                     │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ - formData: ContactFormData                          │   │
│  │ - loading: boolean                                   │   │
│  │ - submitStatus: {type, message}                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Event Handlers                                       │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ - handleChange(): Updates form data                  │   │
│  │ - handleSubmit(): Submits form to API                │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Render Sections                                      │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ 1. Header Section (Hero)                             │   │
│  │ 2. Form & Info Section (2-column grid)               │   │
│  │    ├── Left: Contact Info Card                       │   │
│  │    └── Right: Contact Form                           │   │
│  │ 3. Campuses Section (Campus Cards Grid)              │   │
│  │ 4. Map Section (Location Links)                      │   │
│  │ 5. Social Media Section                              │   │
│  │ 6. Footer Section                                    │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## API Endpoint Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    POST /api/contact/submit                  │
│                   (app/api/contact/submit/route.ts)          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Request Handler (POST)                               │   │
│  │ Entry point: async function POST(request)            │   │
│  └────────────┬─────────────────────────────────────────┘   │
│               │                                              │
│  ┌────────────▼─────────────────────────────────────────┐   │
│  │ Parse JSON Body                                      │   │
│  └────────────┬─────────────────────────────────────────┘   │
│               │                                              │
│  ┌────────────▼─────────────────────────────────────────┐   │
│  │ Validation Layer                                     │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ ✓ Check required fields                              │   │
│  │ ✓ Validate email format (regex)                      │   │
│  │ ✓ Validate phone format (regex)                      │   │
│  │ ✓ Check message length (10+ chars)                   │   │
│  └────────────┬─────────────────────────────────────────┘   │
│               │                                              │
│     ┌─────────┴───────────┐                                  │
│     │                     │                                  │
│   ✓ Valid            ❌ Invalid                              │
│     │                     │                                  │
│     ▼                     ▼                                  │
│  ┌──────────┐      ┌───────────────┐                        │
│  │Process   │      │Return 400 Error│                        │
│  │Submission│      └───────────────┘                        │
│  └────┬─────┘                                               │
│       │                                                     │
│  ┌────▼─────────────────────────────────────────────────┐   │
│  │ Create Submission Object                             │   │
│  │ - Trim whitespace                                    │   │
│  │ - Normalize email (lowercase)                        │   │
│  │ - Clean phone number                                 │   │
│  └────┬─────────────────────────────────────────────────┘   │
│       │                                                     │
│  ┌────▼─────────────────────────────────────────────────┐   │
│  │ Log Submission (Console)                             │   │
│  │ timestamp + all submission data                      │   │
│  └────┬─────────────────────────────────────────────────┘   │
│       │                                                     │
│  ┌────▼─────────────────────────────────────────────────┐   │
│  │ Send Notification (Placeholder)                      │   │
│  │ TODO: Implement with email service                  │   │
│  │ - SendGrid                                           │   │
│  │ - Resend                                             │   │
│  │ - AWS SES                                            │   │
│  │ - Custom SMTP                                        │   │
│  └────┬─────────────────────────────────────────────────┘   │
│       │                                                     │
│  ┌────▼─────────────────────────────────────────────────┐   │
│  │ Return Success Response (200 OK)                     │   │
│  │ - success: true                                      │   │
│  │ - message: confirmation text                         │   │
│  │ - data: submitted form data                          │   │
│  │ - timestamp: submission time                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Form Validation Flow

```
User Input
    │
    ▼
┌─────────────────────────────────┐
│ Client-Side Validation          │
├─────────────────────────────────┤
│ handleChange() updates state    │
│ handleSubmit() validates before │
│ sending to API                  │
└────────────┬────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
❌ Show Error      ✅ Send to API
   Message           (FormData)
    │                 │
    │                 ▼
    │          ┌──────────────────────┐
    │          │ Server Validation    │
    │          ├──────────────────────┤
    │          │ POST /api/contact/   │
    │          │       submit         │
    │          │                      │
    │          │ - Required fields    │
    │          │ - Email format       │
    │          │ - Phone format       │
    │          │ - Message length     │
    │          └─────┬────────┬───────┘
    │                │        │
    │                ▼        ▼
    │            ❌ Error  ✓ Success
    │            400 Res  200 Res
    │                │        │
    └────────────────┴────────┘
                     │
                     ▼
            Update UI with Result
            - Error: Show message
            - Success: Show message
                      & clear form
```

---

## Page Sections Map

```
Contact Page (/contact)
│
├─ Header Section
│  ├─ Branding text
│  ├─ H1 Title
│  ├─ Accent line
│  └─ Description paragraph
│
├─ Contact Form & Info Section (2-column grid)
│  ├─ Left Column: Contact Info Card
│  │  ├─ Organization name
│  │  ├─ Phone (clickable tel: link)
│  │  ├─ Email (clickable mailto: link)
│  │  ├─ Address
│  │  └─ Working hours
│  │
│  └─ Right Column: Contact Form
│     ├─ Form title
│     ├─ Status message display
│     ├─ Name field
│     ├─ Email field
│     ├─ Phone field
│     ├─ Campus select
│     ├─ Subject field
│     ├─ Message textarea
│     └─ Submit button
│
├─ Campuses Section
│  ├─ Section title
│  ├─ Intro text
│  └─ 4 Campus Cards (grid layout)
│     ├─ Main Campus – Abees
│     ├─ Sultan Hussein Campus
│     ├─ King Mariout Campus
│     └─ KLS International Campus
│
├─ Map/Find Us Section
│  ├─ Section title
│  ├─ Intro text
│  └─ 4 Map Links
│     ├─ Main Campus map link
│     ├─ Sultan Hussein map link
│     ├─ King Mariout map link
│     └─ International map link
│
├─ Social Media Section
│  ├─ Section title
│  ├─ Intro text
│  └─ Social media placeholder
│
└─ Footer Section
   ├─ School name
   ├─ Heritage info
   └─ Edge Education mention
```

---

## Technology Stack

```
Frontend
├─ React (UI component)
├─ TypeScript (type safety)
├─ Next.js 16 (framework)
├─ Tailwind CSS (styling)
└─ React Hooks (state management)

Backend
├─ Next.js API Routes
├─ TypeScript
├─ Node.js (runtime)
└─ Express-like routing

Type System
├─ ContactFormData interface
└─ ContactSubmissionResponse interface

Validation
├─ Client-side (React)
├─ Server-side (API route)
├─ Regex patterns (email, phone)
└─ Length checks (message)
```

---

## Response Status Codes

```
┌──────┬────────────────────────────────────────────┐
│ Code │ Scenario                                   │
├──────┼────────────────────────────────────────────┤
│ 200  │ Success - Form submitted successfully     │
├──────┼────────────────────────────────────────────┤
│ 400  │ Bad Request - Validation error            │
│      │ - Missing required field                  │
│      │ - Invalid email format                    │
│      │ - Invalid phone format                    │
│      │ - Message too short                       │
├──────┼────────────────────────────────────────────┤
│ 500  │ Server Error - Unexpected error           │
│      │ - JSON parsing error                      │
│      │ - Unhandled exception                     │
└──────┴────────────────────────────────────────────┘
```

---

Created: 2026-11-15
Version: 1.0
Status: Complete
