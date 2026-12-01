const { Pool } = require('pg');
if (!process.env.DATABASE_URL) console.warn('WARNING: DATABASE_URL is not set.');
module.exports = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 10
});
