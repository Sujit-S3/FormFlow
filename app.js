const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Parse URL-encoded form submissions and serve static CSS/assets.
app.disable('x-powered-by');
app.use(express.urlencoded({ extended: false, limit: '16kb', parameterLimit: 10 }));
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Trim and validate a submitted name on the server.
 * @param {unknown} rawName
 * @returns {{ value: string, error: string | null }}
 */
function validateName(rawName) {
  const value = typeof rawName === 'string' ? rawName.trim() : '';

  if (!value) {
    return {
      value: '',
      error: 'Please enter your name before submitting.'
    };
  }

  if (value.length > 50) {
    return {
      value,
      error: 'Please enter a name with 50 characters or fewer.'
    };
  }

  if (!/\p{L}/u.test(value)) {
    return {
      value,
      error: 'Please enter a valid name that includes at least one letter.'
    };
  }

  return { value, error: null };
}

app.get('/', (req, res) => {
  res.render('index', {
    name: '',
    error: null
  });
});

app.post('/greet', (req, res) => {
  const { value, error } = validateName(req.body?.name);

  if (error) {
    return res.status(400).render('index', {
      name: value,
      error
    });
  }

  return res.render('greeting', {
    name: value
  });
});

if (require.main === module) app.listen(PORT, () => {
  console.log(`FormFlow server running at http://localhost:${PORT}`);
});


module.exports = app;
