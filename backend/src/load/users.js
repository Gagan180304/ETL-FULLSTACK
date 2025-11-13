const { pgPool } = require('../utils/db');

async function loadUsers(users) {
  if (!users || users.length === 0) return;

  const client = await pgPool.connect();
  try {
    for (const user of users) {
      await client.query(
        `INSERT INTO dim_users (name, email, created_at, updated_at)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (email) DO UPDATE
         SET updated_at = EXCLUDED.updated_at`,
        [user.name, user.email, user.createdAt, user.updatedAt]
      );
    }
    console.log(`Loaded ${users.length} users into PostgreSQL`);
  } finally {
    client.release();
  }
}

module.exports = { loadUsers };
