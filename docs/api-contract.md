# API Contract

Base URL: `/api`

All requests and responses use JSON.
Protected routes need this header: `Authorization: Bearer <token>`

All responses use this format:

```json
{ "success": true, "message": "Description", "data": {} }
```

On errors `success` is `false`, `data` is omitted and `message` explains what went wrong.

Status codes: 400 bad request, 401 not logged in, 403 not allowed, 404 not found, 500 server error.

---

## Status: what is implemented

| Endpoint                             | Status                               |
| ------------------------------------ | ------------------------------------ |
| GET /api/health                      | Done                                 |
| POST /api/review                     | Done (rule-based analysis)           |
| GET /api/snippets                    | Done (returns an empty list for now) |
| POST, GET /:id, DELETE /api/snippets | In progress                          |
| /api/auth/register, /login, /me      | In progress                          |

---

## Health

### GET /api/health

Response (200):

```json
{ "success": true, "message": "DevReview AI API is running", "status": "OK" }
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

Note: the analysis is currently rule-based (var, console.log, any, ==, eval, long lines). It can be replaced by an AI model without changing this contract.

---

## Snippets (protected once authentication is ready)

### GET /api/snippets

Response (200):

```json
{ "success": true, "message": "Snippets retrieved successfully", "data": [] }
```

### POST /api/snippets

Save a code snippet.

Request:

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
  "success": true,
  "message": "Snippet created",
  "data": {
    "_id": "s1",
    "title": "Login function",
    "language": "javascript",
    "code": "function login() {}",
    "createdAt": "2026-12-01T10:00:00Z"
  }
}
```

### GET /api/snippets/:id

Returns one snippet in `data`.

### DELETE /api/snippets/:id

Response (200):

```json
{ "success": true, "message": "Snippet deleted" }
```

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
  "success": true,
  "message": "User created",
  "data": { "id": "u1", "name": "Reem", "email": "reem@example.com" }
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
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt_token_here",
    "user": { "id": "u1", "name": "Reem", "email": "reem@example.com" }
  }
}
```

### GET /api/auth/me (protected)

Response (200):

```json
{
  "success": true,
  "message": "Current user",
  "data": { "id": "u1", "name": "Reem", "email": "reem@example.com" }
}
```
