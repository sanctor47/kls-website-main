# Contact API Testing Guide

## Quick Start

### 1. Test with cURL

```bash
# Basic valid submission
curl -X POST http://localhost:3000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+20 128 444 2140",
    "subject": "General Inquiry",
    "message": "I would like to know more about your school programs."
  }'

# With campus selection
curl -X POST http://localhost:3000/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane.smith@email.com",
    "phone": "+201012345678",
    "subject": "Admissions Question",
    "message": "What are the admission requirements for grade 10?",
    "campus": "abees"
  }'
```

### 2. Test with JavaScript/Fetch

```javascript
// In browser console or Node.js
async function testContactAPI() {
  const response = await fetch('/api/contact/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test User',
      email: 'test@example.com',
      phone: '+201234567890',
      subject: 'Test Subject',
      message: 'This is a test message with sufficient content.',
      campus: 'general'
    })
  });

  const data = await response.json();
  console.log(data);
  return data;
}

// Run the test
testContactAPI().then(console.log).catch(console.error);
```

### 3. Test with Thunder Client or Postman

**URL:** `POST http://localhost:3000/api/contact/submit`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "name": "Sample Contact",
  "email": "sample@example.com",
  "phone": "+20 128 444 2140",
  "subject": "Sample Subject",
  "message": "This is a sample message for testing the contact API endpoint.",
  "campus": "sultan"
}
```

## Validation Test Cases

### ✅ Valid Submission
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+20 128 444 2140",
  "subject": "Inquiry",
  "message": "I have a question about your programs."
}
```
**Expected Response:** 200 OK with success message

---

### ❌ Missing Required Field (name)
```json
{
  "email": "john@example.com",
  "phone": "+20 128 444 2140",
  "subject": "Inquiry",
  "message": "I have a question about your programs."
}
```
**Expected Response:** 400 Bad Request - "Missing required fields: name"

---

### ❌ Invalid Email Format
```json
{
  "name": "John Doe",
  "email": "invalid-email",
  "phone": "+20 128 444 2140",
  "subject": "Inquiry",
  "message": "I have a question about your programs."
}
```
**Expected Response:** 400 Bad Request - "Invalid email address format"

---

### ❌ Invalid Phone Format
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "not-a-phone",
  "subject": "Inquiry",
  "message": "I have a question about your programs."
}
```
**Expected Response:** 400 Bad Request - "Invalid phone number format"

---

### ❌ Message Too Short
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+20 128 444 2140",
  "subject": "Inquiry",
  "message": "Short"
}
```
**Expected Response:** 400 Bad Request - "Message must be at least 10 characters long"

---

### ❌ Multiple Missing Fields
```json
{
  "email": "john@example.com",
  "phone": "+20 128 444 2140"
}
```
**Expected Response:** 400 Bad Request - "Missing required fields: name, subject, message"

---

## Campus Option Tests

### Test with Different Campuses
```javascript
const campuses = ['general', 'abees', 'sultan', 'mariout', 'international'];

for (const campus of campuses) {
  const response = await fetch('/api/contact/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test User',
      email: 'test@example.com',
      phone: '+201234567890',
      subject: `Test for ${campus}`,
      message: 'This is a test message for the contact form.',
      campus: campus
    })
  });

  const data = await response.json();
  console.log(`Campus: ${campus}`, data.success ? '✓' : '✗');
}
```

---

## Browser DevTools Test

### Using Chrome/Firefox DevTools Network Tab:

1. Open DevTools (F12)
2. Go to **Network** tab
3. Fill out the contact form on `/contact` page
4. Submit the form
5. Check the `submit` request in the Network tab
6. Review the request headers and response body

---

## Load Testing

### Simple Load Test with Node.js

```javascript
const http = require('http');

function makeRequest() {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      name: `Test User ${Date.now()}`,
      email: `test${Date.now()}@example.com`,
      phone: '+201234567890',
      subject: 'Load Test',
      message: 'This is a load test message with sufficient length.'
    });

    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/contact/submit',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => { responseData += chunk; });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
        });
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

// Run 10 requests
async function loadTest() {
  console.log('Starting load test...');
  const start = Date.now();
  
  try {
    const results = await Promise.all(
      Array(10).fill(null).map(() => makeRequest())
    );
    
    const success = results.filter(r => r.status === 200).length;
    const time = Date.now() - start;
    
    console.log(`Completed 10 requests in ${time}ms`);
    console.log(`Success: ${success}/10`);
  } catch (error) {
    console.error('Load test error:', error);
  }
}

loadTest();
```

---

## Expected Console Logs

When a form is submitted successfully, you should see in server logs:

```
📧 New Contact Enquiry: {
  timestamp: '2026-11-15T15:47:42.265Z',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+20 128 444 2140',
  subject: 'General Inquiry',
  message: 'I would like to know more about your school programs.',
  campus: 'general'
}
📨 Notification email would be sent to contact team
```

---

## Common Issues & Solutions

### Issue: CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Add CORS headers to the API route if calling from external domain.

### Issue: 404 Not Found
```
POST /api/contact/submit 404 (Not Found)
```
**Solution:** Ensure the route file is at `app/api/contact/submit/route.ts` and the Next.js dev server is running.

### Issue: Invalid JSON in Request
```
SyntaxError: Unexpected token < in JSON at position 0
```
**Solution:** Check that all JSON strings are properly quoted and no trailing commas exist.

### Issue: Timeout
```
Request timeout after 30000ms
```
**Solution:** Check server logs and ensure the server is running and responsive.

---

## Production Checklist

- [ ] Email service configured (SendGrid, Resend, etc.)
- [ ] Database storage implemented
- [ ] Rate limiting configured
- [ ] CAPTCHA added (optional but recommended)
- [ ] Error monitoring set up (Sentry, etc.)
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Sensitive data not logged
- [ ] Tests written for happy path and error cases
- [ ] API documentation updated
- [ ] Monitoring and alerts configured

---

Created: 2026-11-15
Version: 1.0
