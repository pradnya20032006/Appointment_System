const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

/* -------- USER -------- */

// Create User
app.post('/user', async (req, res) => {
  const { fname, mname, lname, gender, address, email } = req.body;

  await pool.query(
    "INSERT INTO users (fname, mname, lname, gender, address, email) VALUES ($1,$2,$3,$4,$5,$6)",
    [fname, mname, lname, gender, address, email]
  );

  res.send("User Added");
});

// Get Users
app.get('/users', async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.json(result.rows);
});

/* -------- SERVICE PROVIDER -------- */

app.post('/provider', async (req, res) => {
  const { name, service_type, specialization, email, availability, verification_status } = req.body;

  await pool.query(
    "INSERT INTO service_provider (name, service_type, specialization, email, availability, verification_status) VALUES ($1,$2,$3,$4,$5,$6)",
    [name, service_type, specialization, email, availability, verification_status]
  );

  res.send("Provider Added");
});

app.get('/providers', async (req, res) => {
  const result = await pool.query("SELECT * FROM service_provider");
  res.json(result.rows);
});

/* -------- APPOINTMENT -------- */

app.post('/appointment', async (req, res) => {
  const { user_id, provider_id, date, time, status } = req.body;

  await pool.query(
    "INSERT INTO appointment (user_id, provider_id, date, time, status) VALUES ($1,$2,$3,$4,$5)",
    [user_id, provider_id, date, time, status]
  );

  res.send("Appointment Booked");
});

app.get('/appointments', async (req, res) => {
  const result = await pool.query("SELECT * FROM appointment");
  res.json(result.rows);
});

/* -------- PAYMENT -------- */

app.post('/payment', async (req, res) => {
  const { user_id, a_id, amount, status, mode } = req.body;

  await pool.query(
    "INSERT INTO payment (user_id, a_id, amount, status, mode) VALUES ($1,$2,$3,$4,$5)",
    [user_id, a_id, amount, status, mode]
  );

  res.send("Payment Done");
});

/* -------- DELETE -------- */

app.delete('/appointment/:id', async (req, res) => {
  await pool.query("DELETE FROM appointment WHERE a_id=$1", [req.params.id]);
  res.send("Deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));