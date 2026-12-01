require("dotenv").config({
  path: require("path").join(__dirname, "..", ".env"),
});

const app = require("./app");
const { validateEnv } = require("./config/env");

const { createDocumentsTable } = require("./services/rds.service");

validateEnv();

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`AssetChain backend running on port ${PORT}`);

  try {
    await createDocumentsTable();
  } catch (error) {
    console.error("Documents table creation failed:", error.message);
  }
});