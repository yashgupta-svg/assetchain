const express = require("express");

const {
  getAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
} = require("../controllers/asset.controller");

const {
  authenticateToken,
} = require("../middleware/auth.middleware");

const {
  authorizeRoles,
} = require("../middleware/role.middleware");

const router = express.Router();

// Read → Admin, Manager, User
router.get(
  "/",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getAssets
);

// Read single asset → Admin, Manager, User
router.get(
  "/:id",
  authenticateToken,
  authorizeRoles("admin", "manager", "user"),
  getAssetById
);

// Create → Admin, Manager
router.post(
  "/",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  createAsset
);

// Update → Admin, Manager
router.put(
  "/:id",
  authenticateToken,
  authorizeRoles("admin", "manager"),
  updateAsset
);

// Delete → Admin only
router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  deleteAsset
);

module.exports = router;