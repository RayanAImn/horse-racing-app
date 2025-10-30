const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

app.get('/health', (_, res) => res.send('OK'));

// Root route provides a friendly message instead of "Cannot GET /"
app.get('/', (_, res) => {
  res.send('Horse Racing API is running. Try GET /health or GET /api/reports/winning-trainers');
});

// Example report: winning trainers (you can add more later)
app.get('/api/reports/winning-trainers', async (_, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT DISTINCT tr.fname AS trainerF, tr.lname AS trainerL,
             h.horseName, r.raceName, r.trackName, r.raceDate
      FROM Trainer tr
      JOIN Horse h ON h.stableId = tr.stableId
      JOIN RaceResults rr ON rr.horseId = h.horseId AND rr.results = 'first'
      JOIN Race r ON r.raceId = rr.raceId
      ORDER BY tr.lname, tr.fname, r.raceDate DESC
    `);
    res.json(rows);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

const PORT = parseInt(process.env.PORT, 10) || 4000;

// Startup: verify DB connectivity then start server
async function startServer() {
  try {
    // quick test query
    await pool.query('SELECT 1');
    console.log('Successfully connected to the database');
  } catch (err) {
    console.error('Database connection failed:', err.message || err);
    // continue starting the server so health checks still work
  }

  app.listen(PORT, () =>
    console.log(`API running at http://localhost:${PORT}`)
  );
}

startServer();
