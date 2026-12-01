const express = require("express");
const multer = require("multer");

const {
  getAWSStatus,
  getAWSServices,
} = require("../controllers/aws.controller");

const {
  testConnection,
} = require("../services/rds.service");

const {
  listFiles,
  uploadFile,
} = require("../controllers/s3.controller");

const {
  authenticateToken,
} = require("../middleware/auth.middleware");

const {
  authorizeRoles,
} = require("../middleware/role.middleware");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.get("/status", getAWSStatus);

router.get("/services", getAWSServices);

router.get("/rds-test", async (req, res) => {
  try {
    const result = await testConnection();

    res.json({
      success: true,
      message: "RDS PostgreSQL connection successful",
      databaseTime: result.current_time,
    });
  } catch (error) {
    console.error(
      "RDS connection error:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "RDS PostgreSQL connection failed",
      error: error.message,
    });
  }
});


router.get(
  "/s3-files",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  listFiles
);

router.post(
  "/s3-upload",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  upload.single("file"),
  uploadFile
);
module.exports = router;