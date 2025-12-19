# API Contracts

## Base URL

```
https://api.rechargehub.com/v1
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### POST `/auth/login`

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "user": {
    "id": "user123",
    "name": "John Doe",
    "email": "user@example.com",
    "phone": "9876543210"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### POST `/auth/signup`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

**Response**: Same as login

#### GET `/auth/profile`

**Response**:
```json
{
  "id": "user123",
  "name": "John Doe",
  "email": "user@example.com",
  "phone": "9876543210",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### PUT `/auth/profile`

**Request Body**:
```json
{
  "name": "John Doe Updated",
  "phone": "9876543210"
}
```

**Response**: Updated user object

---

### Recharge

#### POST `/recharge/detect-operator`

**Request Body**:
```json
{
  "number": "9876543210"
}
```

**Response**:
```json
{
  "operator": {
    "id": "jio",
    "name": "Jio",
    "logo": "https://cdn.example.com/jio.png"
  },
  "circle": "Delhi"
}
```

#### GET `/recharge/plans`

**Query Parameters**:
- `operator`: Operator ID (e.g., "jio")
- `circle`: Circle name (e.g., "Delhi")

**Response**:
```json
{
  "plans": [
    {
      "id": "plan123",
      "price": 99,
      "validity": "28 days",
      "data": "2GB/day",
      "description": "Unlimited calls + 2GB/day data",
      "operator": "jio"
    }
  ]
}
```

#### POST `/recharge/process`

**Request Body**:
```json
{
  "number": "9876543210",
  "operator": "jio",
  "planId": "plan123",
  "circle": "Delhi",
  "type": "mobile"
}
```

**Response**:
```json
{
  "transactionId": "TXN123456",
  "status": "pending",
  "amount": 99,
  "createdAt": "2024-12-12T10:00:00Z"
}
```

#### POST `/recharge/dth-info`

**Request Body**:
```json
{
  "subscriberId": "123456789012"
}
```

**Response**:
```json
{
  "subscriberId": "123456789012",
  "operator": "Tata Sky",
  "customerName": "John Doe",
  "status": "active"
}
```

---

### Plans

#### GET `/plans`

**Query Parameters**:
- `operator`: Filter by operator (optional)
- `circle`: Filter by circle (optional)
- `priceMin`: Minimum price (optional)
- `priceMax`: Maximum price (optional)

**Response**:
```json
{
  "plans": [
    {
      "id": "plan123",
      "operator": "jio",
      "price": 99,
      "validity": "28 days",
      "data": "2GB/day",
      "description": "Unlimited calls + 2GB/day data"
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 20
}
```

#### GET `/plans/:planId`

**Response**:
```json
{
  "id": "plan123",
  "operator": "jio",
  "price": 99,
  "validity": "28 days",
  "data": "2GB/day",
  "description": "Unlimited calls + 2GB/day data",
  "features": ["Unlimited calls", "2GB/day data", "100 SMS/day"]
}
```

#### POST `/plans/compare`

**Request Body**:
```json
{
  "planIds": ["plan123", "plan456", "plan789"]
}
```

**Response**:
```json
{
  "plans": [
    {
      "id": "plan123",
      "price": 99,
      "validity": "28 days",
      "data": "2GB/day"
    }
  ],
  "comparison": {
    "cheapest": "plan123",
    "bestValue": "plan456"
  }
}
```

---

### Payments

#### GET `/payments/methods`

**Response**:
```json
{
  "methods": [
    {
      "id": "card",
      "name": "Credit/Debit Card",
      "icon": "card",
      "available": true
    },
    {
      "id": "upi",
      "name": "UPI",
      "icon": "smartphone",
      "available": true
    }
  ]
}
```

#### POST `/payments/process`

**Request Body**:
```json
{
  "transactionId": "TXN123456",
  "method": "card",
  "details": {
    "cardNumber": "1234567890123456",
    "expiry": "12/25",
    "cvv": "123"
  }
}
```

**Response**:
```json
{
  "paymentId": "PAY123456",
  "status": "success",
  "transactionId": "TXN123456",
  "amount": 99,
  "processedAt": "2024-12-12T10:05:00Z"
}
```

#### GET `/payments/verify/:paymentId`

**Response**:
```json
{
  "paymentId": "PAY123456",
  "status": "success",
  "transactionId": "TXN123456",
  "amount": 99
}
```

---

### History

#### GET `/history/transactions`

**Query Parameters**:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `status`: Filter by status (optional)
- `type`: Filter by type (optional)
- `startDate`: Start date (optional)
- `endDate`: End date (optional)

**Response**:
```json
{
  "transactions": [
    {
      "id": "TXN123456",
      "date": "2024-12-10T10:00:00Z",
      "type": "mobile",
      "number": "9876543210",
      "amount": 299,
      "status": "success",
      "operator": "Jio"
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 10
}
```

#### GET `/history/transactions/:transactionId`

**Response**:
```json
{
  "id": "TXN123456",
  "date": "2024-12-10T10:00:00Z",
  "type": "mobile",
  "number": "9876543210",
  "amount": 299,
  "status": "success",
  "operator": "Jio",
  "plan": {
    "id": "plan123",
    "price": 299,
    "validity": "28 days",
    "data": "2GB/day"
  },
  "payment": {
    "method": "card",
    "paymentId": "PAY123456"
  }
}
```

#### GET `/history/receipt/:transactionId`

**Response**: PDF file (blob)

---

### Support

#### GET `/support/faqs`

**Response**:
```json
{
  "faqs": [
    {
      "id": "faq1",
      "question": "How do I recharge my mobile?",
      "answer": "Enter your 10-digit mobile number...",
      "category": "recharge"
    }
  ]
}
```

#### POST `/support/tickets`

**Request Body**:
```json
{
  "subject": "Recharge not applied",
  "message": "I recharged my number but it didn't reflect...",
  "category": "technical"
}
```

**Response**:
```json
{
  "ticketId": "TKT123456",
  "status": "open",
  "createdAt": "2024-12-12T10:00:00Z"
}
```

#### GET `/support/tickets`

**Response**:
```json
{
  "tickets": [
    {
      "id": "TKT123456",
      "subject": "Recharge not applied",
      "status": "open",
      "createdAt": "2024-12-12T10:00:00Z"
    }
  ]
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

### Common Error Codes

- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `422`: Validation Error
- `500`: Internal Server Error

### Example Error Response

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid mobile number",
    "details": {
      "field": "number",
      "reason": "Must be 10 digits"
    }
  }
}
```

---

## Rate Limiting

- **Authentication endpoints**: 5 requests per minute
- **Recharge endpoints**: 10 requests per minute
- **Other endpoints**: 60 requests per minute

Rate limit headers:
```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 59
X-RateLimit-Reset: 1639123200
```

