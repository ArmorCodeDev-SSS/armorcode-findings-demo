// Intentionally vulnerable: Reflected XSS.
// Exists only to generate a CodeQL js/reflected-xss finding.

const express = require('express');
const app = express();

app.get('/echo', (req, res) => {
  const msg = req.query.msg;
  // SINK: unsanitized user input written to HTML response
  res.set('Content-Type', 'text/html');
  res.send('<html><body><h1>You said:</h1><div>' + msg + '</div></body></html>');
});

app.get('/profile', (req, res) => {
  const name = req.query.name;
  // Another reflected-XSS sink using template string
  res.send(`<p>Welcome, ${name}!</p>`);
});

// Also includes an insecure eval for js/code-injection
app.get('/calc', (req, res) => {
  const expr = req.query.expr;
  // SINK: user input into eval
  const result = eval(expr);
  res.json({ result });
});

module.exports = app;
