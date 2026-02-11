# Berlyn Creations Website - API Contracts

## Frontend-Backend Integration

### Contact Form Submission

**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "phone": "string (optional)",
  "message": "string (required)"
}
```

**Response:**
```json
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "phone": "string or null",
  "message": "string",
  "timestamp": "ISO datetime",
  "status": "email_sent | email_failed | pending"
}
```

**Functionality:**
1. Validates input data
2. Saves submission to MongoDB (`contact_submissions` collection)
3. Sends email notification to info@berlyn.in via Gmail SMTP
4. Returns submission confirmation with status

**Email Template:**
- Styled HTML email with Berlyn Creations branding
- Contains: Name, Email, Phone, Message
- Sent from: brandellox@gmail.com
- Delivered to: info@berlyn.in

### Get Contact Submissions (Admin)

**Endpoint:** `GET /api/contact`

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "string",
    "email": "string",
    "phone": "string or null",
    "message": "string",
    "timestamp": "ISO datetime",
    "status": "string"
  }
]
```

**Functionality:**
- Returns all contact submissions sorted by timestamp (newest first)
- For admin/backend review purposes

## Environment Variables

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=test_database
CORS_ORIGINS=*

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=brandellox@gmail.com
SMTP_PASSWORD=[Gmail App Password]
EMAIL_FROM=brandellox@gmail.com
EMAIL_TO=info@berlyn.in
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=[Backend URL provided by deployment]
```

## Database Collections

### contact_submissions
- **id**: UUID (string)
- **name**: String
- **email**: String (validated)
- **phone**: String (optional)
- **message**: Text
- **timestamp**: DateTime
- **status**: String (pending, email_sent, email_failed)

## Deployment Notes

- Frontend: React app (port 3000 in development)
- Backend: FastAPI (port 8001, accessed via /api prefix)
- Database: MongoDB
- Email: Gmail SMTP with App Password authentication
- All form submissions are saved even if email fails
