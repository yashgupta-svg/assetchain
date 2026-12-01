const requiredEnv = [
  "JWT_SECRET",
  "AWS_REGION",
  "AWS_S3_BUCKET",
  "RDS_HOST",
  "RDS_PORT",
  "RDS_DATABASE",
  "RDS_USER",
  "RDS_PASSWORD",
];

const validateEnv = () => {
  const missing = requiredEnv.filter(
    (key) => !process.env[key]
  );

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
  }
};

module.exports = {
  validateEnv,
};