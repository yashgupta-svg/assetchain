const express = require("express");

const {
  getTransfers,
  getTransferById,
  createTransfer,
  updateTransferStatus,
} = require("../controllers/transfer.controller");

const {
  authenticateToken,
} = require("../middleware/auth.middleware");

const {
  authorizeRoles,
} = require("../middleware/role.middleware");

const router = express.Router();

// Read transfers → Admin, Manager, User
router.get(
  "/",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getTransfers
);

// Read single transfer → Admin, Manager, User
router.get(
  "/:id",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getTransferById
);

// Create transfer → Admin, Manager
router.post(
  "/",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  createTransfer
);

// Update transfer status → Admin, Manager
router.put(
  "/:id/status",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  updateTransferStatus
);

module.exports = router;