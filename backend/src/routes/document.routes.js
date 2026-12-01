const express = require("express");

const {
  getDocuments,
  downloadDocument,
} = require("../controllers/document.controller");

const {
  authenticateToken,
} = require("../middleware/auth.middleware");

const {
  authorizeRoles,
} = require("../middleware/role.middleware");

const router = express.Router();

router.get(
  "/",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  getDocuments
);

router.get(
  "/:id/download",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  downloadDocument
);

module.exports = router;