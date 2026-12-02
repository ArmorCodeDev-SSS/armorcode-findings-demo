// Intentionally vulnerable: SQL injection via string concatenation.
// DO NOT USE IN PRODUCTION. This exists to produce a CodeQL finding.

const mysql = require('mysql');
const express = require('express');
const app = express();

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'demo'
});

app.get('/user', (req, res) => {
  const id = req.query.id;
  // SINK: user-controlled input concatenated into SQL query (js/sql-injection)
  const query = "SELECT * FROM users WHERE id = '" + id + "'";
  connection.query(query, (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

app.get('/search', (req, res) => {
  const name = req.query.name;
  // Another SQLi sink
  connection.query(`SELECT * FROM users WHERE name LIKE '%${name}%'`, (e, r) => {
    res.json(r);
  });
});

module.exports = app;
