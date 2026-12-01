const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.RDS_HOST,
  port: Number(process.env.RDS_PORT || 5432),
  database: process.env.RDS_DATABASE || "postgres",
  user: process.env.RDS_USER,
  password: process.env.RDS_PASSWORD,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 5,
  idleTimeoutMillis: 30000,
});


const createDocumentsTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS documents (
      id SERIAL PRIMARY KEY,
      file_name VARCHAR(255) NOT NULL,
      s3_bucket VARCHAR(255) NOT NULL,
      uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log("Documents table ready");
};



const testConnection = async () => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      "SELECT NOW() AS current_time"
    );

    return result.rows[0];
  } finally {
    client.release();
  }
};

module.exports = {
  pool,
  testConnection,
  createDocumentsTable,
};
