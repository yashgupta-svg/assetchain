const express = require("express");

const {
  getBlocks,
  getBlockByNumber,
  getTransactionById,
  getNetworkInfo,
} = require("../controllers/blockchain.controller");

const {
  authenticateToken,
} = require("../middleware/auth.middleware");

const {
  authorizeRoles,
} = require("../middleware/role.middleware");

const router = express.Router();

// View blocks → Admin, Manager, User
router.get(
  "/blocks",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getBlocks
);

// View single block → Admin, Manager, User
router.get(
  "/blocks/:number",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getBlockByNumber
);

// View transaction → Admin, Manager, User
router.get(
  "/transactions/:txId",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getTransactionById
);

// View network info → Admin, Manager, User
router.get(
  "/network",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getNetworkInfo
);

module.exports = router;