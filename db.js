const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'appointments_db',
  password: '#Oscar1234', // change this
  port: 5432,
});

module.exports = pool;