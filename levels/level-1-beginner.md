# Level 1: Beginner — FormFlow

- **Program:** Cognifyz Technologies — Full Stack Development Internship
- **Level:** Level 1: Beginner
- **Submission Status:** Not submitted (documentation only)

---

## Task 1: HTML Structure and Basic Server Interaction

- **Status:** Completed and verified
- **Objective:** Introduce the concept of server-side rendering and basic form submissions.

### How It Works (Form, Express Routes, and EJS Rendering)

1. **HTML Form (`GET /` → `views/index.ejs`):**
   - `GET /` renders `views/index.ejs` with `{ name: '', error: null }`.
   - `views/index.ejs` provides an accessible HTML5 form (`action="/greet"`, `method="POST"`) with a `<label for="name">` associated with `<input type="text" id="name" name="name">`, `autocomplete="name"`, `maxlength="50"`, and ARIA attributes (`aria-required`, `aria-invalid`, `aria-describedby`).
   - Static CSS is served from `public/styles.css` via `express.static`.

2. **Express Request Handling (`POST /greet` in `app.js`):**
   - `express.urlencoded({ extended: false })` parses the submitted `application/x-www-form-urlencoded` body into `req.body.name`.
   - `validateName(rawName)` trims whitespace and validates on the server:
     - Rejects empty or whitespace-only input.
     - Rejects values longer than 50 characters.
     - Rejects values without at least one letter (`/\p{L}/u`).
   - On validation failure, Express responds with HTTP `400` and re-renders `views/index.ejs` with the error message (`role="alert"`) and preserved `name` so the user can retry.
   - On valid input, Express renders `views/greeting.ejs` with the trimmed `name`.

3. **Safe EJS Server-Side Rendering:**
   - Both `views/index.ejs` and `views/greeting.ejs` output user-provided values using EJS's escaped tag `<%= ... %>` (never `<%- ... %>`), ensuring special HTML characters like `<` and `>` are escaped rather than rendered as raw HTML.

### Project Files Implementing Task 1

- [`app.js`](../app.js) — Express app setup, static middleware, URL-encoded parser, `validateName()`, and `GET /` + `POST /greet` routes
- [`package.json`](../package.json) — Project metadata, `start` script (`node app.js`), and dependencies (`express` `^5.3.0`, `ejs` `^7.0.2`)
- [`views/index.ejs`](../views/index.ejs) — Accessible input form and server-rendered error banner
- [`views/greeting.ejs`](../views/greeting.ejs) — Server-rendered personalized greeting page with escaped output
- [`public/styles.css`](../public/styles.css) — Responsive styling for desktop and mobile viewports
- [`README.md`](../README.md) — Setup, run, and request-flow documentation

### Setup and Run Commands

```bash
npm install
npm start
```

Or run directly with:

```bash
node app.js
```

Then open `http://localhost:3000` in a browser.

### Verification Performed and Results

Verified against a live `node app.js` instance on `PORT=3457` (exited cleanly with code `0` after `SIGTERM` shutdown):

- `GET /` → HTTP `200`; confirmed `<form action="/greet" ...>` and `<label for="name">` present.
- `GET /styles.css` → HTTP `200`; confirmed stylesheet served (`2929` bytes).
- `POST /greet` with `"  Ada Lovelace  "` → HTTP `200`; confirmed trimmed server-rendered output `"Hello, Ada Lovelace!"`.
- `POST /greet` with `"<script>alert(1)</script>"` → HTTP `200`; confirmed HTML escaping (`&lt;script&gt;alert(1)&lt;/script&gt;`) with no raw `<script>` tag rendered.
- `POST /greet` with `"   "` → HTTP `400`; confirmed error `"Please enter your name before submitting."` and form preserved.
- `POST /greet` with `"12345"` → HTTP `400`; confirmed letter-requirement error and preserved `value="12345"`.
- `POST /greet` with 51 `'A'` characters → HTTP `400`; confirmed 50-character limit error.

---

## Task 2: Inline Styles, Basic Interaction, and Server-Side Validation

- **Status:** Not started

