const { pool } = require("./rds.service");

const createDocument = async (fileName, bucket) => {
  const result = await pool.query(
    `
    INSERT INTO documents (file_name, s3_bucket)
    VALUES ($1, $2)
    RETURNING *
    `,
    [fileName, bucket]
  );

  return result.rows[0];
};

const getDocuments = async () => {
  const result = await pool.query(
    `
    SELECT id, file_name, s3_bucket, uploaded_at
    FROM documents
    ORDER BY uploaded_at DESC
    `
  );

  return result.rows;
};

const getDocumentById = async (id) => {
  const result = await pool.query(
    `
    SELECT id, file_name, s3_bucket, uploaded_at
    FROM documents
    WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

module.exports = {
  createDocument,
  getDocuments,
  getDocumentById,
};