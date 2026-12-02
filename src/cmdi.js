// Intentionally vulnerable: OS command injection.
// Exists only to generate a CodeQL js/command-line-injection finding.

const { exec } = require('child_process');
const express = require('express');
const app = express();

app.get('/ping', (req, res) => {
  const host = req.query.host;
  // SINK: untrusted input passed directly into shell command
  exec('ping -c 1 ' + host, (err, stdout, stderr) => {
    if (err) return res.status(500).send(stderr);
    res.type('text/plain').send(stdout);
  });
});

app.get('/dns', (req, res) => {
  const domain = req.query.domain;
  // Another command-injection sink
  exec(`nslookup ${domain}`, (e, out) => res.send(out));
});

module.exports = app;
