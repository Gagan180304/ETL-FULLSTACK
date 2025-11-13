// backend/src/index.js
const express = require('express');
const cors = require('cors');
const cron = require('cron');
const orchestrator = require('./orchestrator');

// ✅ Import pgPool from utils/db.js or utils/index.js
let pgPool;
try {
  ({ pgPool } = require('./utils/db')); // if db.js exists
} catch (err) {
  ({ pgPool } = require('./utils')); // fallback if only index.js exists
  console.log("ℹ️ Using ./utils/index.js for pgPool");
}

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Health check
app.get('/', (req, res) => {
  res.send('ETL Backend API is running ✅');
});

// ✅ Route: GET /api/users
console.log('Registering GET /api/users route...');
app.get('/api/users', async (req, res) => {
  try {
    console.log("➡️ /api/users route hit");
    const result = await pgPool.query('SELECT * FROM dim_users ORDER BY updated_at DESC');
    console.log("✅ Query result:", result.rows);
    res.json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching users from PostgreSQL:', err);
    res.status(500).json({ error: 'Failed to fetch users', details: err.message });
  }
});


// ✅ Route: POST /run-etl
app.post('/run-etl', async (req, res) => {
  try {
    console.log('Manual ETL trigger received...');
    await orchestrator.runETL();
    res.json({ message: 'ETL job completed successfully' });
  } catch (err) {
    console.error('ETL job failed:', err);
    res.status(500).json({ error: 'ETL job failed', details: err.message });
  }
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend API running on port ${PORT}`);
});

// ✅ Run ETL immediately once for testing
(async () => {
  console.log('Starting ETL immediately...');
  await orchestrator.runETL();
})();

// ✅ Schedule nightly ETL (2 AM)
const job = new cron.CronJob('0 2 * * *', async () => {
  console.log('Starting scheduled ETL...');
  await orchestrator.runETL();
});
job.start();
console.log('ETL scheduler started.');
