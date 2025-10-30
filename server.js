const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.get('/health', (_, res) => res.send('OK'));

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

app.listen(process.env.PORT, () =>
  console.log(`API running at http://localhost:${process.env.PORT}`)
);
