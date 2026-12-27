# FormFlow — Task 1: HTML Structure and Basic Server Interaction

A beginner-friendly Node.js, Express, and EJS web application demonstrating accessible HTML forms, URL-encoded form submission, server-side validation, and safe server-side rendering.

## Project Structure

```text
FormFlow/
├── .github/workflows/ci.yml  # Coursework CI checks
├── .gitignore
├── app.js                    # Express server, middleware, and GET/POST routes
├── levels/
│   └── level-1-beginner.md   # Level 1 implementation notes
├── package.json              # Project metadata, scripts, and dependencies
├── package-lock.json         # Locked dependency versions
├── README.md                 # Setup instructions and request flow overview
├── public/
│   └── styles.css            # Responsive, accessible CSS styling
├── test/
│   └── http.test.cjs         # HTTP route and validation tests
└── views/
    ├── index.ejs             # Name input form and inline validation error display
    └── greeting.ejs          # Server-rendered personalized greeting page
```

## Setup and Running

1. Install dependencies:
   ```bash
   npm ci
   ```

2. Start the server:
   ```bash
   npm start
   ```
   (Or run `node app.js` directly.)

3. Open the app in your browser:
   ```text
   http://localhost:3000
   ```

## Usage

- **Valid submission:** Enter a name (for example, `Ada Lovelace`) and click **Greet Me** to view the personalized server-rendered greeting.
- **Empty or invalid submission:** Submit an empty field, whitespace, a value without any letters (such as `12345`), or a name longer than 50 characters to see the server-side validation error while keeping the form available to try again.

## How the GET, POST, and EJS Flow Works

1. **`GET /` (Render the Form):**
   - When you visit `http://localhost:3000/`, Express handles the `GET /` route in `app.js` and calls `res.render('index', { name: '', error: null })`.
   - EJS compiles `views/index.ejs` into HTML on the server and sends it to the browser, along with the stylesheet at `/styles.css` served from `public/`.

2. **`POST /greet` (Submit and Validate):**
   - Submitting the `<form action="/greet" method="POST">` sends the form field as `application/x-www-form-urlencoded` data in the HTTP request body.
   - `express.urlencoded({ extended: false })` parses the body into `req.body.name`.
   - The server trims whitespace and validates the input in `validateName()`:
     - **Invalid input:** Express responds with status `400` and re-renders `views/index.ejs` with an error message and the submitted value so the user can correct it.
     - **Valid input:** Express renders `views/greeting.ejs` with the trimmed `name`.

3. **Safe EJS Rendering:**
   - User-provided values are output using EJS's escaped tag `<%= ... %>` (never `<%- ... %>`), so HTML special characters like `<` and `>` are automatically escaped and cannot execute as raw HTML or scripts.


## Tests

Run the HTTP route and validation tests with:

```bash
npm test
```

## Data handling

Submitted names are validated and rendered in the response only. This
coursework app does not store submissions in a database or file.

## Verified interface walkthrough

Actual screenshots from a local run of the application using a fictional name. This is an educational Express/EJS form demonstration, not a data collection service. A numeric-only name is rejected by server validation; a valid fictional name returns a personalized, server-rendered greeting.

![Name entry form](docs/media/start.jpg)

![Validation feedback](docs/media/validation.jpg)

![Server-rendered greeting](docs/media/greeting.jpg)
