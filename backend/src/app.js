const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const assetRoutes = require("./routes/asset.routes");
const transferRoutes = require("./routes/transfer.routes");
const approvalRoutes = require("./routes/approval.routes");
const documentRoutes = require("./routes/document.routes");
const blockchainRoutes = require("./routes/blockchain.routes");
const awsRoutes = require("./routes/aws.routes");
const authRoutes = require("./routes/auth.routes");

const {
  notFoundHandler,
  errorHandler,
} = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/transfers", transferRoutes);
app.use("/api/approvals", approvalRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/blockchain", blockchainRoutes);
app.use("/api/aws", awsRoutes);
app.use("/api/auth", authRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

module.exports = app;