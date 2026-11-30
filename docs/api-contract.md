# API Contract

Base URL: `/api`
All requests and responses use JSON, except file upload (multipart/form-data).
Protected routes need this header: `Authorization: Bearer <token>`

---

## Auth

### POST /api/auth/register

Request:

```json
{ "name": "Reem", "email": "reem@example.com", "password": "123456" }
```

Response (201):

```json
{
  "message": "User created",
  "user": { "id": "u1", "name": "Reem", "email": "reem@example.com" }
}
```

### POST /api/auth/login

Request:

```json
{ "email": "reem@example.com", "password": "123456" }
```

Response (200):

```json
{
  "token": "jwt_token_here",
  "user": { "id": "u1", "name": "Reem", "email": "reem@example.com" }
}
```

### GET /api/auth/me (protected)

Response (200):

```json
{ "id": "u1", "name": "Reem", "email": "reem@example.com" }
```

---

## Snippets (all protected)

### POST /api/snippets

Upload a code snippet. Send as multipart/form-data (file) OR JSON (pasted code).
JSON request:

```json
{
  "title": "Login function",
  "language": "javascript",
  "code": "function login() {}"
}
```

Response (201):

```json
{
  "id": "s1",
  "title": "Login function",
  "language": "javascript",
  "code": "function login() {}",
  "createdAt": "2026-12-01T10:00:00Z"
}
```

### GET /api/snippets

List the current user's snippets.
Response (200):

```json
[
  {
    "id": "s1",
    "title": "Login function",
    "language": "javascript",
    "createdAt": "2026-12-01T10:00:00Z"
  }
]
```

### GET /api/snippets/:id

Response (200):

```json
{
  "id": "s1",
  "title": "Login function",
  "language": "javascript",
  "code": "function login() {}",
  "createdAt": "2026-12-01T10:00:00Z"
}
```

### DELETE /api/snippets/:id

Response (200):

```json
{ "message": "Snippet deleted" }
```

---

## AI Review (protected)

### POST /api/snippets/:id/review

Runs the AI review on a snippet. No request body.
Response (200):

```json
{
  "snippetId": "s1",
  "styleIssues": [
    "Use const instead of var",
    "Function name should be camelCase"
  ],
  "refactoringSuggestions": ["Split login() into smaller functions"],
  "documentation": "login(): validates user credentials and returns a token...",
  "unitTestStubs": "describe('login', () => { it('should ...', () => {}); });"
}
```

### GET /api/snippets/:id/review

Get the latest saved review for a snippet. Same response shape as above.

---

## Errors (all endpoints)

```json
{ "error": "Message describing what went wrong" }
```

Status codes: 400 bad request, 401 not logged in, 403 not allowed, 404 not found, 500 server error.
