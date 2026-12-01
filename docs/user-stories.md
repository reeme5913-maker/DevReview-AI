# User Stories and Acceptance Criteria

DevReview AI - Collaborative Code Style & Documentation Hub

Each story follows the format: _As a [user], I want [goal] so that [benefit]._

---

## 1. Authentication

### US-1.1 Register

As a developer, I want to create an account so that my code reviews are saved privately.

Acceptance criteria:

- The registration form asks for name, email and password.
- The system rejects an email that is already registered.
- Passwords are stored hashed, never as plain text.
- After a successful registration the user can log in.

### US-1.2 Login

As a registered developer, I want to log in so that I can access my dashboard.

Acceptance criteria:

- The user enters email and password.
- If a field is empty, an error message is shown and nothing is submitted.
- With valid credentials the system returns a JWT token and the user is redirected to the dashboard.
- With invalid credentials an error message is shown.

### US-1.3 Protected data

As a developer, I want my snippets to be private so that other users cannot read my code.

Acceptance criteria:

- Snippet endpoints require a valid JWT token.
- A request without a token or with an invalid token is rejected with status 401.
- A user can only read and delete their own snippets.

---

## 2. Code Upload

### US-2.1 Upload a file

As a developer, I want to upload a .js, .jsx, .ts or .tsx file so that it can be reviewed.

Acceptance criteria:

- The upload page accepts only .js, .jsx, .ts and .tsx files.
- After choosing a file, its content appears in the editor and its name fills the title field.
- The language is detected from the file extension.

### US-2.2 Paste code

As a developer, I want to paste code directly so that I do not need to create a file.

Acceptance criteria:

- The editor shows a live line counter.
- A Clear button empties the editor.
- If the editor is empty and the user clicks Run AI Code Review, an error message is shown.

---

## 3. AI Code Review

### US-3.1 Style and best-practice feedback

As a developer, I want the AI to analyze my code so that I find style problems and bad patterns early.

Acceptance criteria:

- The review shows an overall quality score from 0 to 100.
- Each finding has a level (warning or critical), a title and an explanation.
- Findings are listed next to the source code, which is displayed with line numbers.

### US-3.2 Refactoring suggestions

As a developer, I want a suggested improved version of my code so that I can fix issues quickly.

Acceptance criteria:

- The review shows a refactored version of the code in a separate block.
- Each suggestion is explained in plain language.

---

## 4. Documentation Generation

### US-4.1 Generated documentation

As a developer, I want documentation generated for my code so that I do not have to write it by hand.

Acceptance criteria:

- The documentation page shows the module description, function parameters (name, type, required, description) and the return value.
- The user can copy the documentation as Markdown.
- The user can download the documentation as a .md file.

---

## 5. Unit Test Suggestions

### US-5.1 Test stubs

As a developer, I want unit test stubs generated for my functions so that I can start testing quickly.

Acceptance criteria:

- The tests page shows generated test cases in a Jest style (describe / it / expect).
- The page shows the number of generated test cases and the target frameworks.
- The user can export the tests as a .spec.ts file.

---

## 6. Dashboard and Navigation

### US-6.1 Dashboard overview

As a developer, I want a dashboard so that I can see my recent reviews and code quality at a glance.

Acceptance criteria:

- The dashboard shows summary statistics (total reviews, average score, issues resolved).
- It lists recent code reviews with file name, language, score and status.
- It shows insight bars for code style, security and test coverage.

### US-6.2 Landing page

As a visitor, I want to understand what DevReview AI does so that I can decide to sign up.

Acceptance criteria:

- The landing page explains the product and how it works in three steps.
- It has buttons that lead to the upload page and to the login page.

---

## Non-functional requirements

- The app is responsive and uses a consistent design across pages.
- The frontend is written in React with TypeScript.
- The backend exposes RESTful APIs built with Node.js and Express.
- The whole project can be started with Docker Compose.
- Unit tests are written with Jest and React Testing Library.
