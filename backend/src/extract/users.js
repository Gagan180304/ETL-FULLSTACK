const { mongoClient } = require('../utils/db');

async function getLastRunTimestamp() {
  return null; // first run: fetch all users
}

async function extractUsers() {
  await mongoClient.connect();            // connect MongoDB
  const db = mongoClient.db();            // use DB from URI
  const lastRunTimestamp = await getLastRunTimestamp();

  const users = await db.collection('users').find({
    updatedAt: { $gt: lastRunTimestamp || new Date(0) }
  }).toArray();

  console.log(`Extracted ${users.length} users from MongoDB`);
  await mongoClient.close();              // close connection
  return users;
}

module.exports = { extractUsers };
