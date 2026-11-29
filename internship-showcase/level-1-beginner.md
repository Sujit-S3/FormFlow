# Level 1: Beginner

- **Internship Program:** Cognifyz Technologies — Full Stack Development
- **Level Name:** Level 1: Beginner
- **Internship Progress:** 1 task completed (`Task 1`) out of 8 total tasks (at least 5 tasks required to complete the internship)

## Completed Tasks and Projects
- **Task 1: HTML Structure and Basic Server Interaction** — Implemented in **FormFlow** ([`app.js`](../app.js), [`views/index.ejs`](../views/index.ejs), [`views/greeting.ejs`](../views/greeting.ejs), [`public/styles.css`](../public/styles.css), [`package.json`](../package.json), [`README.md`](../README.md)):
  1. Created semantic, accessible HTML5 form markup for user input (`GET /` rendering `views/index.ejs`).
  2. Set up a Node.js server using Express (`^5.3.0`) with static asset serving and URL-encoded body parsing.
  3. Implemented server-side endpoints (`GET /` and `POST /greet`) to render the form, trim and validate submitted names (`validateName()`), and handle error vs. success states.
  4. Used EJS (`^7.0.2`) server-side rendering with escaped output (`<%= ... %>`) to dynamically generate the personalized greeting page (`views/greeting.ejs`) or inline validation error feedback (`views/index.ejs`).

> **Pending in Level 1: Beginner:** **Task 2: Inline Styles, Basic Interaction, and Server-Side Validation** has not been implemented yet.

## Skills and Tools Demonstrated
- **Runtime & Package Management:** Node.js (`v24.18.0`), npm (`package.json`, `package-lock.json`)
- **Backend & Routing:** Express (`^5.3.0`), `express.urlencoded({ extended: false })`, `express.static`, HTTP `200`/`400` response handling
- **Server-Side Rendering:** EJS (`^7.0.2`) templates (`views/index.ejs`, `views/greeting.ejs`) with XSS-safe escaped interpolation (`<%= ... %>`)
- **Frontend & Accessibility:** Semantic HTML5 form controls (`<label for="name">`, `autocomplete="name"`, `required`, `aria-required`, `aria-invalid`, `aria-describedby`, `role="alert"`), responsive CSS3 (`public/styles.css`)
- **Validation:** Server-side input trimming, non-empty check, 50-character length check, and Unicode letter check (`/\p{L}/u`)

## Verifiable Outcomes / Achievements
- Built and verified the complete `FormFlow` application for Task 1 on local server `PORT=3456`:
  - `GET /` returned HTTP `200` with the form (`action="/greet"`) and associated label (`for="name"`).
  - `GET /styles.css` returned HTTP `200` (`2929` bytes).
  - `POST /greet` with `"  Ada Lovelace  "` returned HTTP `200` and rendered `"Hello, Ada Lovelace!"` (trimmed on the server).
  - `POST /greet` with `"<b>Ada</b>"` returned HTTP `200` and rendered `&lt;b&gt;Ada&lt;/b&gt;` with no raw HTML injected.
  - `POST /greet` with `"   "`, `"12345"`, and a 51-character string each returned HTTP `400` with inline error messages and preserved the form.
  - Confirmed clean server shutdown (`SIGTERM`, zero remaining listeners on port `3456`).

## Missing Details to Provide
- `[INSERT YOUR FULL NAME]`
- `[INSERT INTERNSHIP START DATE / COHORT]` (optional)
- `[INSERT GITHUB REPOSITORY LINK]`
- `[INSERT RECORDED DEMO VIDEO LINK]` (after recording)
- Confirmation of whether you plan to complete **Task 2** next (since at least 5 of 8 tasks are required overall)

