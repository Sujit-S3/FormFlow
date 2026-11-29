# Cognifyz Technologies Internship — Video Script & Storyboard

> **Review Note:** Updated with confirmed program details from your Cognifyz Technologies **Full Stack Development** task PDF (**Level 1: Beginner — Task 1: HTML Structure and Basic Server Interaction**). Replace the remaining `[INSERT ...]` personal/link placeholders before recording.

---

## Video Metadata
- **Target Duration:** ~1.5–2.5 minutes (for Task 1)
- **Presenter:** `[INSERT YOUR FULL NAME]`
- **Program:** Cognifyz Technologies — **Full Stack Development Internship**
- **Level:** **Level 1: Beginner**
- **Task:** **Task 1: HTML Structure and Basic Server Interaction** (`FormFlow`)

---

## Scene-by-Scene Storyboard & Script

### Scene 1: Introduction (0:00 – 0:20)
- **Visual:** Title slide or webcam/screen view showing the `FormFlow` project folder open in your editor.
- **On-Screen Text:**
  - `[INSERT YOUR FULL NAME]`
  - `Cognifyz Technologies — Full Stack Development Internship`
  - `Level 1: Beginner • Task 1: HTML Structure and Basic Server Interaction`
- **Voiceover:**
  > "Hello everyone, my name is `[INSERT YOUR FULL NAME]`, and I am an intern in the **Full Stack Development** program at **Cognifyz Technologies**. In this video, I'm demonstrating **Level 1: Beginner — Task 1: HTML Structure and Basic Server Interaction**, implemented in a Node.js web app called **FormFlow**."

---

### Scene 2: Project Structure & Tech Stack (0:20 – 0:45)
- **Visual:** Show the `FormFlow/` directory tree in the editor (`app.js`, `package.json`, `README.md`, `views/index.ejs`, `views/greeting.ejs`, and `public/styles.css`). Briefly scroll through `package.json` to highlight `express` and `ejs`.
- **On-Screen Text:**
  - `Node.js + Express + EJS`
  - `GET /` → `views/index.ejs`
  - `POST /greet` → server validation → `views/greeting.ejs`
- **Voiceover:**
  > "The goal of Task 1 is to introduce server-side rendering and basic form submissions. FormFlow uses Node.js and Express in `app.js` to serve static styles from `public/` and parse URL-encoded form data, paired with two EJS templates in `views/`—`index.ejs` for the input form and `greeting.ejs` for the dynamic server-rendered response."

---

### Scene 3: Code Walkthrough — Accessibility, Validation & Safe Rendering (0:45 – 1:15)
- **Visual:** Briefly highlight three parts of the code:
  1. `views/index.ejs`: `<label for="name">`, `autocomplete="name"`, `aria-invalid`, `aria-describedby`, and the `role="alert"` error banner.
  2. `app.js`: `validateName(rawName)` trimming whitespace, checking for empty input, enforcing the 50-character limit, and requiring at least one letter (`/\p{L}/u`).
  3. `views/greeting.ejs`: Escaped EJS output `<%= name %>` (not raw `<%- ... %>`).
- **On-Screen Text:**
  - `Accessible HTML5 form controls & ARIA error states`
  - `Server-side trimming & validation (HTTP 400 on invalid input)`
  - `XSS-safe EJS rendering with <%= ... %>`
- **Voiceover:**
  > "In `index.ejs`, the form uses an associated label, `autocomplete`, and ARIA attributes so validation errors are accessible. In `app.js`, `POST /greet` trims and validates the submitted name on the server—returning HTTP `400` with an inline error message if the input is empty, over 50 characters, or has no letters. All user-provided values are rendered using EJS's escaped `<%= ... %>` syntax rather than raw HTML."

---

### Scene 4: Live Application Demo (1:15 – 1:55)
- **Visual:**
  1. Run `npm start` in the terminal (`FormFlow server running at http://localhost:3000`).
  2. Open `http://localhost:3000` in the browser.
  3. Submit whitespace or `"12345"` to show the server returning status `400` and displaying the inline error banner while keeping the form ready to retry.
  4. Submit `"  Ada Lovelace  "` (or your own name) to show the trimmed, server-rendered greeting page (`Hello, Ada Lovelace!`), then click **Try another name** to return to `/`.
- **On-Screen Text:**
  - `1. Empty / invalid input → inline server error`
  - `2. Valid input → trimmed, server-rendered greeting`
- **Voiceover:**
  > "Let's start the server with `npm start` and open `http://localhost:3000`. Submitting blank spaces or `12345` triggers server-side validation and displays an accessible error banner right on the page. When I submit a valid name with extra spaces around it, Express trims the input and EJS renders the personalized greeting page."

---

### Scene 5: Closing (1:55 – 2:10)
- **Visual:** Return to `README.md` or a closing slide with your GitHub repository link.
- **On-Screen Text:**
  - `Level 1: Beginner — Task 1 Complete`
  - `Thank you, Cognifyz Technologies!`
  - `[INSERT GITHUB REPOSITORY LINK]`
- **Voiceover:**
  > "That completes **Task 1: HTML Structure and Basic Server Interaction** for Level 1 of my Full Stack Development internship at Cognifyz Technologies. You can find the source code at `[INSERT GITHUB REPOSITORY LINK]`. Thanks for watching!"
