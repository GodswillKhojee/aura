# 🔌 Aura API Documentation

## Base URL

```
http://localhost:8000
```

## Authentication

Aura uses **session-based authentication**. After successful login, a session cookie is set and used for subsequent requests.

### Headers Required

```
Content-Type: application/json
```

For authenticated requests:
```
Cookie: sessionid=<session_id>
```

## API Endpoints

### 1. Register User

Create a new user account.

**Endpoint**: `POST /auth/register`

**Request Body**:
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "username": "john_doe",
  "email": "john@example.com"
}
```

**Error Responses**:

400 Bad Request - Missing fields:
```json
{
  "success": false,
  "error": "All fields are required"
}
```

400 Bad Request - Username exists:
```json
{
  "success": false,
  "error": "Username already exists"
}
```

400 Bad Request - Email exists:
```json
{
  "success": false,
  "error": "Email already exists"
}
```

500 Internal Server Error:
```json
{
  "success": false,
  "error": "Error message"
}
```

**Example Request** (JavaScript):
```javascript
const response = await axios.post('http://localhost:8000/auth/register', {
  username: 'john_doe',
  email: 'john@example.com',
  password: 'securePassword123'
}, {
  withCredentials: true
});
```

**Example Request** (cURL):
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

---

### 2. Login User

Authenticate user and create session.

**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "username": "string",
  "password": "string"
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "username": "john_doe",
  "email": "john@example.com"
}
```

**Error Responses**:

400 Bad Request - Missing fields:
```json
{
  "success": false,
  "error": "Username and password are required"
}
```

401 Unauthorized - Invalid credentials:
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

500 Internal Server Error:
```json
{
  "success": false,
  "error": "Error message"
}
```

**Example Request** (JavaScript):
```javascript
const response = await axios.post('http://localhost:8000/auth/login', {
  username: 'john_doe',
  password: 'securePassword123'
}, {
  withCredentials: true
});
```

**Example Request** (cURL):
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "john_doe",
    "password": "securePassword123"
  }'
```

---

### 3. Logout User

End user session.

**Endpoint**: `POST /auth/logout`

**Request Body**: None (empty object)

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**Example Request** (JavaScript):
```javascript
const response = await axios.post('http://localhost:8000/auth/logout', {}, {
  withCredentials: true
});
```

**Example Request** (cURL):
```bash
curl -X POST http://localhost:8000/auth/logout \
  -b cookies.txt
```

---

### 4. Get Current User

Get information about currently logged-in user.

**Endpoint**: `GET /auth/me`

**Request Body**: None

**Success Response** (200 OK) - Authenticated:
```json
{
  "authenticated": true,
  "username": "john_doe",
  "email": "john@example.com"
}
```

**Success Response** (200 OK) - Not Authenticated:
```json
{
  "authenticated": false
}
```

**Example Request** (JavaScript):
```javascript
const response = await axios.get('http://localhost:8000/auth/me', {
  withCredentials: true
});
```

**Example Request** (cURL):
```bash
curl -X GET http://localhost:8000/auth/me \
  -b cookies.txt
```

---

## Frontend Integration

### Using Axios

**Setup Axios Instance**:
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
```

**Register User**:
```javascript
try {
  const response = await api.post('/auth/register', {
    username: 'john_doe',
    email: 'john@example.com',
    password: 'securePassword123'
  });
  
  if (response.data.success) {
    console.log('User registered:', response.data.username);
  }
} catch (error) {
  console.error('Registration failed:', error.response?.data?.error);
}
```

**Login User**:
```javascript
try {
  const response = await api.post('/auth/login', {
    username: 'john_doe',
    password: 'securePassword123'
  });
  
  if (response.data.success) {
    console.log('Logged in:', response.data.username);
    // Store user data in state/context
  }
} catch (error) {
  console.error('Login failed:', error.response?.data?.error);
}
```

**Logout User**:
```javascript
try {
  const response = await api.post('/auth/logout', {});
  
  if (response.data.success) {
    console.log('Logged out successfully');
    // Clear user data from state/context
  }
} catch (error) {
  console.error('Logout failed:', error);
}
```

**Check Authentication**:
```javascript
try {
  const response = await api.get('/auth/me');
  
  if (response.data.authenticated) {
    console.log('User is logged in:', response.data.username);
  } else {
    console.log('User is not logged in');
  }
} catch (error) {
  console.error('Auth check failed:', error);
}
```

---

## Error Handling

### HTTP Status Codes

- **200 OK**: Request successful
- **400 Bad Request**: Invalid input or validation error
- **401 Unauthorized**: Invalid credentials
- **500 Internal Server Error**: Server error

### Error Response Format

All errors follow this format:
```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

### Frontend Error Handling

```javascript
try {
  const response = await api.post('/auth/login', data);
  // Handle success
} catch (error) {
  if (error.response) {
    // Server responded with error
    const errorMessage = error.response.data.error;
    const statusCode = error.response.status;
    
    if (statusCode === 401) {
      console.error('Invalid credentials');
    } else if (statusCode === 400) {
      console.error('Validation error:', errorMessage);
    } else {
      console.error('Server error:', errorMessage);
    }
  } else if (error.request) {
    // Request made but no response
    console.error('No response from server');
  } else {
    // Error setting up request
    console.error('Request error:', error.message);
  }
}
```

---

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:3000`
- `http://127.0.0.1:3000`
- `http://localhost:5173`
- `http://127.0.0.1:5173`

If you need to add more origins, update `CORS_ALLOWED_ORIGINS` in `backend/aura_backend/settings.py`.

---

## Session Management

### Session Cookie

After successful login, Django sets a session cookie:
```
sessionid=<random_session_id>
```

This cookie is:
- **HttpOnly**: Cannot be accessed by JavaScript
- **Secure**: Only sent over HTTPS (in production)
- **SameSite**: Lax (prevents CSRF attacks)

### Session Expiration

Sessions expire after:
- **2 weeks** of inactivity (default Django setting)
- User logs out
- Session is manually deleted

### Checking Session Status

Use the `/auth/me` endpoint to check if a session is still valid.

---

## Rate Limiting

Currently, there is **no rate limiting** implemented. For production, consider adding:

1. Django rate limiting middleware
2. API throttling
3. CAPTCHA for registration/login

---

## Security Considerations

### Current Security Features

✅ Password hashing (Django's built-in)
✅ CSRF protection (Django middleware)
✅ Session-based authentication
✅ CORS configuration
✅ SQL injection protection (Django ORM)

### Recommended for Production

⚠️ Use HTTPS only
⚠️ Set secure session cookies
⚠️ Implement rate limiting
⚠️ Add email verification
⚠️ Implement password reset
⚠️ Add two-factor authentication
⚠️ Use environment variables for secrets
⚠️ Enable Django security middleware
⚠️ Add API versioning
⚠️ Implement request logging

---

## Testing the API

### Using Postman

1. **Register**:
   - Method: POST
   - URL: `http://localhost:8000/auth/register`
   - Body (JSON):
     ```json
     {
       "username": "test_user",
       "email": "test@example.com",
       "password": "testpass123"
     }
     ```

2. **Login**:
   - Method: POST
   - URL: `http://localhost:8000/auth/login`
   - Body (JSON):
     ```json
     {
       "username": "test_user",
       "password": "testpass123"
     }
     ```
   - Enable "Save cookies" in Postman

3. **Check Auth**:
   - Method: GET
   - URL: `http://localhost:8000/auth/me`
   - Cookies will be sent automatically

4. **Logout**:
   - Method: POST
   - URL: `http://localhost:8000/auth/logout`
   - Body: `{}`

### Using Browser DevTools

1. Open browser console
2. Run:
```javascript
// Register
fetch('http://localhost:8000/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    username: 'test_user',
    email: 'test@example.com',
    password: 'testpass123'
  })
}).then(r => r.json()).then(console.log);

// Login
fetch('http://localhost:8000/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    username: 'test_user',
    password: 'testpass123'
  })
}).then(r => r.json()).then(console.log);

// Check auth
fetch('http://localhost:8000/auth/me', {
  credentials: 'include'
}).then(r => r.json()).then(console.log);

// Logout
fetch('http://localhost:8000/auth/logout', {
  method: 'POST',
  credentials: 'include',
  body: '{}'
}).then(r => r.json()).then(console.log);
```

---

## Database Schema

### User Model

Django's built-in User model is used:

```python
User {
  id: Integer (Primary Key)
  username: String (Unique, Max 150 chars)
  email: String (Unique)
  password: String (Hashed)
  first_name: String (Optional)
  last_name: String (Optional)
  is_active: Boolean (Default: True)
  is_staff: Boolean (Default: False)
  is_superuser: Boolean (Default: False)
  date_joined: DateTime
  last_login: DateTime
}
```

---

## Future API Endpoints (Not Implemented)

These endpoints could be added in the future:

- `POST /api/posts` - Create post
- `GET /api/posts` - Get all posts
- `POST /api/posts/:id/like` - Like post
- `POST /api/posts/:id/comment` - Comment on post
- `GET /api/clubs` - Get all clubs
- `POST /api/clubs/:id/join` - Join club
- `GET /api/events` - Get all events
- `POST /api/events/:id/attend` - Attend event
- `GET /api/leaderboard` - Get leaderboard
- `GET /api/quests` - Get quests
- `POST /api/quests/:id/complete` - Complete quest

---

## API Versioning

Currently, the API is **not versioned**. For future versions, consider:

```
/api/v1/auth/login
/api/v2/auth/login
```

---

## Changelog

### Version 1.0.0 (Current)
- Initial release
- Basic authentication endpoints
- Session-based auth
- CORS support

---

**For more information, see the main [README.md](README.md) or [TROUBLESHOOTING.md](TROUBLESHOOTING.md)**
