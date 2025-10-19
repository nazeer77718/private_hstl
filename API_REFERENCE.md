# API Reference - HostelEase

Complete API documentation for HostelEase backend.

**Base URL:** `http://localhost:5000/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## Auth Endpoints

### Register User
**POST** `/auth/register`

Create a new user account (admin or student).

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "studentId": "STU12345",
  "phone": "+1234567890",
  "department": "Computer Science",
  "year": 2
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "64f5a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login
**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "64f5a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Get Current User
**GET** `/auth/me`

Get logged-in user details.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "64f5a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "studentId": "STU12345",
    "phone": "+1234567890",
    "department": "Computer Science",
    "year": 2
  }
}
```

---

## Room Endpoints

### Get All Rooms
**GET** `/rooms`

Retrieve all rooms with optional filters.

**Query Parameters:**
- `status` - Filter by status (available, occupied, maintenance)
- `type` - Filter by type (single, double, triple, quad)
- `available` - Filter by availability (true/false)

**Example:**
```
GET /rooms?status=available&type=double
```

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "64f5a1b2c3d4e5f6a7b8c9d1",
      "roomNumber": "101",
      "floor": 1,
      "type": "double",
      "capacity": 2,
      "occupied": 1,
      "available": true,
      "gender": "any",
      "amenities": ["WiFi", "AC", "Study Table"],
      "rent": 500,
      "status": "available",
      "occupants": [...],
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Get Single Room
**GET** `/rooms/:id`

Get details of a specific room.

**Response:** `200 OK`

### Create Room
**POST** `/rooms` 🔒 *Admin Only*

Create a new room.

**Request Body:**
```json
{
  "roomNumber": "101",
  "floor": 1,
  "type": "double",
  "capacity": 2,
  "rent": 500,
  "gender": "any",
  "amenities": ["WiFi", "AC", "Study Table", "Wardrobe"],
  "status": "available"
}
```

**Response:** `201 Created`

### Update Room
**PUT** `/rooms/:id` 🔒 *Admin Only*

Update room details.

**Request Body:** (partial update supported)
```json
{
  "rent": 550,
  "status": "maintenance"
}
```

**Response:** `200 OK`

### Delete Room
**DELETE** `/rooms/:id` 🔒 *Admin Only*

Delete a room (only if no occupants).

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {}
}
```

---

## Application Endpoints

### Get All Applications
**GET** `/applications`

Get applications (students see only their own).

**Query Parameters:**
- `status` - Filter by status (pending, approved, rejected)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "64f5a1b2c3d4e5f6a7b8c9d2",
      "student": {
        "_id": "64f5a1b2c3d4e5f6a7b8c9d0",
        "name": "John Doe",
        "email": "john@example.com",
        "studentId": "STU12345"
      },
      "roomPreference": "double",
      "duration": "2-semester",
      "reason": "Need accommodation for academic year",
      "status": "pending",
      "applicationDate": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Get Single Application
**GET** `/applications/:id`

Get application details.

**Response:** `200 OK`

### Create Application
**POST** `/applications` 🔒 *Student Only*

Submit a new application.

**Request Body:**
```json
{
  "roomPreference": "double",
  "duration": "2-semester",
  "reason": "I need accommodation because I'm from another city"
}
```

**Validation:**
- `roomPreference`: single, double, triple, quad
- `duration`: 1-semester, 2-semester, 1-year
- `reason`: Required

**Response:** `201 Created`

### Approve Application
**PUT** `/applications/:id/approve` 🔒 *Admin Only*

Approve application and allocate room.

**Request Body:**
```json
{
  "roomId": "64f5a1b2c3d4e5f6a7b8c9d1"
}
```

**Response:** `200 OK`

**Side Effects:**
- Application status → approved
- Room occupancy increased
- Student added to room occupants
- Email notification sent (if configured)

### Reject Application
**PUT** `/applications/:id/reject` 🔒 *Admin Only*

Reject an application.

**Request Body:**
```json
{
  "rejectionReason": "No available rooms matching your preference"
}
```

**Response:** `200 OK`

### Delete Application
**DELETE** `/applications/:id`

Delete application (only pending applications).

**Response:** `200 OK`

---

## Complaint Endpoints

### Get All Complaints
**GET** `/complaints`

Get complaints (students see only their own).

**Query Parameters:**
- `status` - Filter by status (open, in-progress, resolved, closed)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "64f5a1b2c3d4e5f6a7b8c9d3",
      "student": {
        "_id": "64f5a1b2c3d4e5f6a7b8c9d0",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "title": "AC not working",
      "description": "The AC in my room has stopped working since yesterday",
      "category": "maintenance",
      "priority": "high",
      "status": "open",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Get Single Complaint
**GET** `/complaints/:id`

Get complaint details.

**Response:** `200 OK`

### Create Complaint
**POST** `/complaints` 🔒 *Student Only*

Submit a new complaint.

**Request Body:**
```json
{
  "title": "AC not working",
  "description": "The AC in my room has stopped working since yesterday",
  "category": "maintenance",
  "priority": "high",
  "room": "64f5a1b2c3d4e5f6a7b8c9d1"
}
```

**Validation:**
- `category`: maintenance, cleanliness, security, facilities, other
- `priority`: low, medium, high, urgent
- `room`: Optional

**Response:** `201 Created`

### Update Complaint
**PUT** `/complaints/:id` 🔒 *Admin Only*

Update complaint status and resolution.

**Request Body:**
```json
{
  "status": "resolved",
  "resolution": "AC has been repaired by the maintenance team"
}
```

**Response:** `200 OK`

**Side Effects:**
- Complaint status updated
- Resolution recorded
- Timestamp added
- Email notification sent (if configured)

### Delete Complaint
**DELETE** `/complaints/:id`

Delete a complaint.

**Response:** `200 OK`

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error or bad request"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role student is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. In production, consider adding rate limiting middleware.

## Pagination

Currently not implemented. All endpoints return complete datasets. For large datasets, implement pagination with `page` and `limit` query parameters.

## Testing with Postman

1. Import the base URL: `http://localhost:5000/api`
2. Create an environment variable for `token`
3. Login and save the token
4. Use `{{token}}` in Authorization headers

## Testing with curl

```bash
# Login and save token
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@hostelease.com","password":"admin123"}' \
  | jq -r '.data.token')

# Use token in requests
curl -X GET http://localhost:5000/api/rooms \
  -H "Authorization: Bearer $TOKEN"
```

---

**Last Updated:** 2024-01-15
