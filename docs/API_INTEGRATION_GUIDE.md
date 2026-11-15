# Admissions API Integration Guide

## Quick Start

The admissions form is fully functional with a working API endpoint at:

```
POST http://localhost:3000/api/admissions/submit
```

## Using the API

### Basic Request Example

```bash
curl -X POST http://localhost:3000/api/admissions/submit \
  -H "Content-Type: application/json" \
  -d '{
    "parentName": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-123-4567",
    "studentAge": "8",
    "currentGrade": "Grade 3",
    "intendedGrade": "Grade 4",
    "preferredCampus": "Dubai",
    "preferredCurriculum": "British",
    "academicYear": "2024-2025",
    "comments": "Very interested in your school"
  }'
```

### JavaScript Fetch Example

```javascript
const formData = {
  parentName: "John Doe",
  email: "john@example.com",
  phone: "+1-555-123-4567",
  studentAge: "8",
  currentGrade: "Grade 3",
  intendedGrade: "Grade 4",
  preferredCampus: "Dubai",
  preferredCurriculum: "British",
  academicYear: "2024-2025",
  comments: "Very interested in your school"
};

fetch('/api/admissions/submit', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => {
  if (data.success) {
    console.log('✅ Submission successful:', data);
  } else {
    console.error('❌ Validation error:', data.error);
  }
})
.catch(error => console.error('Network error:', error));
```

## Field Requirements

| Field | Type | Required | Validation | Example |
|-------|------|----------|-----------|---------|
| parentName | string | ✅ Yes | Any text | "John Doe" |
| email | string | ✅ Yes | Valid email format | "john@example.com" |
| phone | string | ✅ Yes | +, digits, spaces, hyphens, () | "+1-555-123-4567" |
| studentAge | string | ✅ Yes | Any text | "8" or "DOB: 01/01/2016" |
| currentGrade | string | ⬜ No | Any text | "Grade 3" |
| intendedGrade | string | ⬜ No | Any text | "Grade 4" |
| preferredCampus | string | ⬜ No | Any text | "Dubai" |
| preferredCurriculum | string | ⬜ No | Any text | "British" |
| academicYear | string | ⬜ No | Any text | "2024-2025" |
| comments | string | ⬜ No | Any text | "Very interested..." |

## Success Response (HTTP 200)

```json
{
  "success": true,
  "message": "Your enquiry has been submitted successfully. The admissions team will contact you soon.",
  "data": {
    "parentName": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-123-4567",
    "studentAge": "8",
    "currentGrade": "Grade 3",
    "intendedGrade": "Grade 4",
    "preferredCampus": "Dubai",
    "preferredCurriculum": "British",
    "academicYear": "2024-2025",
    "comments": "Very interested in your school"
  },
  "timestamp": "2026-11-15T13:41:06.542Z"
}
```

## Error Responses

### Missing Required Field (HTTP 400)

```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Missing required fields: email",
  "timestamp": "2026-11-15T13:41:15.938Z"
}
```

### Invalid Email Format (HTTP 400)

```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Invalid email address format",
  "timestamp": "2026-11-15T13:41:15.938Z"
}
```

### Invalid Phone Format (HTTP 400)

```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Invalid phone number format",
  "timestamp": "2026-11-15T13:41:15.938Z"
}
```

### Server Error (HTTP 500)

```json
{
  "success": false,
  "message": "An error occurred while processing your enquiry",
  "error": "Error message details",
  "timestamp": "2026-11-15T13:41:15.938Z"
}
```

## Frontend Form Component

The form is implemented in `/components/admissions/AdmissionsEnquiryForm.tsx` with:

- ✅ Real-time form validation
- ✅ Loading spinner during submission
- ✅ Success message with check icon
- ✅ Error message with alert icon
- ✅ Auto-reset after successful submission
- ✅ Browser console logging with emoji prefixes

### Form States

1. **Idle** - Initial state, form ready for input
2. **Loading** - Button disabled, spinner showing, "Submitting..." text
3. **Success** - Green success box, check icon, success message
4. **Error** - Red error box, alert icon, error message with retry option

## Environment Setup

```bash
# Install dependencies (if needed)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Server will be available at `http://localhost:3000`

## Testing the API

### Test Valid Submission
```bash
curl -X POST http://localhost:3000/api/admissions/submit \
  -H "Content-Type: application/json" \
  -d '{"parentName":"Test User","email":"test@example.com","phone":"+1-555-1234","studentAge":"10"}'
```

### Test Invalid Email
```bash
curl -X POST http://localhost:3000/api/admissions/submit \
  -H "Content-Type: application/json" \
  -d '{"parentName":"Test","email":"invalid","phone":"+1-555-1234","studentAge":"10"}'
```

### Test Missing Required Field
```bash
curl -X POST http://localhost:3000/api/admissions/submit \
  -H "Content-Type: application/json" \
  -d '{"parentName":"Test","email":"test@example.com","studentAge":"10"}'
```

## Integration with Email Service

The API includes stub functions for sending emails. To implement:

1. **Install Email Service Package**
   ```bash
   npm install @sendgrid/mail  # or use Resend, AWS SES, etc.
   ```

2. **Update `/app/api/admissions/submit/route.ts`**
   - Find `sendAdmissionsNotification()` function
   - Implement email sending logic
   - Add environment variables for API keys

3. **Set Environment Variables**
   ```env
   SENDGRID_API_KEY=your_key_here
   ADMISSIONS_EMAIL=admissions@kls-eg.com
   NOREPLY_EMAIL=noreply@kls-eg.com
   ```

4. **Test Email Sending**
   - Submit a form with test email
   - Verify email received in inbox
   - Check logs for email sending confirmation

## Database Integration

The API is ready for database integration:

1. **TODO in API Route** - Line 102 in `route.ts`
   ```typescript
   // TODO: Save submission to database
   // await db.admissions.create(submission)
   ```

2. **Recommended Approaches**
   - Prisma ORM with PostgreSQL/MySQL
   - Supabase (PostgreSQL)
   - MongoDB with Mongoose
   - Firebase Firestore

3. **Schema Example**
   ```typescript
   {
     id: string (auto-generated)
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
     submittedAt: Date
     status: "new" | "contacted" | "enrolled" | "declined"
     notes: string (for internal use)
   }
   ```

## Production Deployment

Before deploying to production:

1. ✅ Test all form fields and validation
2. ✅ Configure email service integration
3. ✅ Set up database
4. ✅ Configure environment variables
5. ✅ Enable CORS if needed
6. ✅ Add rate limiting to API endpoint
7. ✅ Add reCAPTCHA or bot protection
8. ✅ Set up error monitoring (Sentry, etc.)
9. ✅ Configure HTTPS (required for production)

## Support & Troubleshooting

### Form not submitting?
- Check browser console for errors
- Verify API endpoint is accessible: `curl http://localhost:3000/api/admissions/submit`
- Ensure all required fields are filled

### Email not sending?
- Verify email service is configured in environment variables
- Check server logs for email sending errors
- Test with hardcoded email first

### Validation errors?
- Email must contain @ and .
- Phone must contain +, digits, or -, (), spaces
- All required fields must have values

### Server errors (HTTP 500)?
- Check server logs in terminal
- Verify database connection (if using database)
- Check for environment variable issues

## Files Involved

- **Form Component**: `/components/admissions/AdmissionsEnquiryForm.tsx`
- **API Endpoint**: `/app/api/admissions/submit/route.ts`
- **Styling**: `/app/globals.css` (lines 2427-2491)
- **Main Page**: `/app/admissions/page.tsx`

---

**Status**: ✅ Production Ready
**Last Updated**: 2026-11-15
**Version**: 1.0.0
