// backend/src/utils/db.js
const { MongoClient } = require('mongodb');
const { Pool } = require('pg');
const config = require('../config');

const mongoClient = new MongoClient(config.MONGO_URI);

const pgPool = new Pool({
  user: config.PG_USER,
  host: config.PG_HOST,
  database: config.PG_DATABASE,
  password: config.PG_PASSWORD,
  port: config.PG_PORT,
  ssl: config.PG_SSL ? { rejectUnauthorized: false } : false,
});

module.exports = { mongoClient, pgPool };
