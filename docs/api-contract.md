# API Contract

Base URL: `/api`
All requests and responses use JSON, except file upload (multipart/form-data).
Protected routes need this header: `Authorization: Bearer <token>`
All responses use this format:

```json
{ "success": true, "message": "Description", "data": {} }
```

## On errors, `success` is `false` and `data` is omitted.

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

## AI Review

### POST /api/review

Analyzes a piece of code and returns the review. It does not need a saved snippet.

Request:

```json
{ "title": "add.js", "code": "var a = 1\nconsole.log(a)" }
```

Response (200):

```json
{
  "success": true,
  "message": "Code review completed",
  "data": {
    "score": 90,
    "findings": [
      {
        "id": 1,
        "level": "warning",
        "title": "Use const or let instead of var",
        "message": "var is function-scoped and can cause bugs.",
        "line": 1
      }
    ],
    "refactoringSuggestions": [
      "Replace var with const (or let if the value changes)."
    ],
    "documentation": "# Module: add.js ...",
    "unitTestStubs": "describe('add', () => { ... })"
  }
}
```

Response (400) when `code` is missing:

```json
{ "success": false, "message": "Field 'code' is required" }
```

Note: the analysis is currently rule-based and can be replaced by an AI model without changing this contract.

---

```json
{ "error": "Message describing what went wrong" }
```

Status codes: 400 bad request, 401 not logged in, 403 not allowed, 404 not found, 500 server error.
