# Contact Us Page & API Documentation

## Overview
A fully-functional Contact Us page has been created for Kaumeya Language Schools with integrated form submission capability and API endpoint.

## Features

### 1. **Contact Us Page** (`app/contact/page.tsx`)

#### Sections:
- **Header Section**: Branded hero with introduction
- **Contact Form & Information**: 
  - Contact form with validation
  - General enquiries information panel
  - Direct contact details (phone, email, address, hours)
- **Campuses Directory**: 
  - All 4 campuses listed with contact information:
    - Main Campus – Abees
    - Sultan Hussein Campus
    - King Mariout Campus
    - KLS International Campus
- **Map/Locations Section**: 
  - Links to Google Maps (ready for customization)
- **Stay Connected Section**: 
  - Social media information placeholder
- **Footer**: School branding and heritage

#### Form Fields:
- Full Name (required)
- Email Address (required)
- Phone Number (required)
- Campus Selection (optional dropdown)
- Subject (required)
- Message (required)

#### Form Features:
- Client-side form validation
- Error and success messages
- Loading state during submission
- Form auto-clears on successful submission
- Responsive design for mobile, tablet, and desktop

### 2. **Contact API Endpoint** (`app/api/contact/submit/route.ts`)

#### Endpoint Details:
- **URL**: `/api/contact/submit`
- **Method**: POST
- **Content-Type**: application/json

#### Request Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+20 128 444 2140",
  "subject": "Admissions Inquiry",
  "message": "I would like more information about your admissions process.",
  "campus": "general"
}
```

#### Response (Success):
```json
{
  "success": true,
  "message": "Thank you for your enquiry! Our team will contact you soon.",
  "data": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+20 128 444 2140",
    "subject": "Admissions Inquiry",
    "message": "I would like more information about your admissions process.",
    "campus": "general"
  },
  "timestamp": "2026-11-15T15:47:42.265Z"
}
```

#### Response (Error):
```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Missing required fields: name, email",
  "timestamp": "2026-11-15T15:47:42.265Z"
}
```

#### Validation Rules:
- **Name**: Required, trimmed
- **Email**: Required, valid email format
- **Phone**: Required, valid phone format (includes +, digits, spaces, hyphens, parentheses)
- **Subject**: Required, trimmed
- **Message**: Required, minimum 10 characters
- **Campus**: Optional, defaults to "general"

#### Campus Options:
- `general` - General Enquiry
- `abees` - Main Campus – Abees
- `sultan` - Sultan Hussein Campus
- `mariout` - King Mariout Campus
- `international` - KLS International Campus

#### HTTP Status Codes:
- **200**: Successful submission
- **400**: Validation error
- **500**: Server error

### 3. **Integration Points**

#### TODO/Future Implementation:
The API includes placeholder functions for:
1. **Database Storage**: Save submissions to your database
2. **Email Notifications**: 
   - Send confirmation email to visitor
   - Send notification email to contact team (info@kls-eg.com)
3. **Submission Logging**: Enhanced logging and analytics

#### Email Service Integration:
The code includes comments showing how to integrate with:
- SendGrid
- Resend
- AWS SES
- Custom email service

### 4. **Styling**
- Uses Tailwind CSS for responsive design
- Color scheme: Blue headers (#003366), Red accents (#DC2626)
- Professional, clean layout
- Mobile-first responsive design

### 5. **Type Safety**
- Full TypeScript support
- Exported interfaces for form data and responses
- Client-side state management with React hooks

## Usage Examples

### Frontend - Form Submission:
The form is automatically handled by the page component. Visitors can:
1. Fill in their information
2. Select their campus (optional)
3. Submit the form
4. Receive confirmation or error message

### Backend - API Call:
```javascript
const response = await fetch('/api/contact/submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+20 128 444 2140',
    subject: 'Inquiry',
    message: 'I am interested in learning more about KLS.',
    campus: 'abees'
  })
});

const result = await response.json();
```

## File Structure
```
app/
├── contact/
│   └── page.tsx                 (Contact Us page component)
└── api/
    └── contact/
        └── submit/
            └── route.ts         (Contact form API endpoint)
```

## Next Steps

1. **Connect Email Service**: Implement email sending in `sendContactNotification()` function
2. **Add Database**: Store submissions in your database
3. **Add Google Maps**: Replace map placeholders with actual Google Maps links
4. **Add Social Media Links**: Update the "Stay Connected" section
5. **Error Handling**: Add additional error handling for edge cases
6. **Rate Limiting**: Consider adding rate limiting to prevent spam
7. **CAPTCHA**: Consider adding reCAPTCHA for additional security

## Testing

To test the page locally:
```bash
npm run dev
```

Navigate to `http://localhost:3000/contact`

To test the API endpoint:
```bash
curl -X POST http://localhost:3000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+201234567890",
    "subject": "Test Subject",
    "message": "This is a test message with sufficient length.",
    "campus": "general"
  }'
```

## Security Considerations

1. **Input Validation**: All inputs are validated on both client and server
2. **Email Validation**: Regex pattern ensures valid email format
3. **Phone Validation**: Regex pattern ensures valid phone format
4. **Message Length**: Minimum 10 characters to prevent spam
5. **HTTPS**: Ensure your site is served over HTTPS in production
6. **CORS**: Configure CORS if the form will be called from external domains
7. **Rate Limiting**: Consider implementing rate limiting on the API endpoint
8. **Sanitization**: Consider sanitizing HTML in messages if storing in database

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility
- Semantic HTML structure
- Proper form labels and error messages
- Focus management for form controls
- Keyboard navigation support

---

Created by: Copilot
Date: 2026-11-15
Status: Ready for production with email service integration
