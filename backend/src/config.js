// backend/src/config.js
require('dotenv').config();

module.exports = {
  // MongoDB connection URI
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/operational',

  // PostgreSQL connection config
  PG_USER: process.env.PG_USER || 'etl_user',
  PG_PASSWORD: process.env.PG_PASSWORD || 'etl_pass',
  PG_DATABASE: process.env.PG_DB || 'analytics',
  PG_HOST: process.env.PG_HOST || 'localhost',
  PG_PORT: process.env.PG_PORT || 5432,
  PG_SSL: false, // set to true if using SSL in production

  // ETL config
  CHUNK_SIZE: process.env.CHUNK_SIZE || 1000,
};
