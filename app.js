const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Parse URL-encoded form submissions and serve static CSS/assets.
app.disable('x-powered-by');
// Only the unsubmitted educational landing is eligible for indexing.
// Do not allow the crawler or shared caches to retain submitted form data.
const PUBLIC_ORIGIN = 'https://formflow-lcrj.onrender.com';
app.use((req, res, next) => {
  res.locals.verifyPublicLanding = ['GET', 'HEAD'].includes(req.method) && req.originalUrl === '/';
  if ((req.method !== 'GET' && req.method !== 'HEAD') || req.originalUrl !== '/') {
    if (!['/robots.txt', '/sitemap.xml', '/styles.css'].includes(req.path)) {
      res.set('X-Robots-Tag', 'noindex, nofollow');
    }
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') res.set('Cache-Control', 'no-store');
  next();
});
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: ' + PUBLIC_ORIGIN + '/sitemap.xml\n');
});
app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml').send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + PUBLIC_ORIGIN + '/</loc></url></urlset>');
});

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
