const express = require("express");

const {
  getApprovals,
  getApprovalById,
  createApproval,
  updateApprovalStatus,
} = require("../controllers/approval.controller");

const {
  authenticateToken,
} = require("../middleware/auth.middleware");

const {
  authorizeRoles,
} = require("../middleware/role.middleware");

const router = express.Router();

// View approvals → Admin, Manager, User
router.get(
  "/",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getApprovals
);

// View single approval → Admin, Manager, User
router.get(
  "/:id",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getApprovalById
);

// Create approval request → Admin, Manager
router.post(
  "/",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  createApproval
);

// Approve/Reject → Admin, Manager ONLY
router.put(
  "/:id/status",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  updateApprovalStatus
);

module.exports = router;