const assetService = require("../services/asset.service");

const getAssets = (req, res) => {
  const assets = assetService.getAllAssets();

  res.json({
    success: true,
    count: assets.length,
    assets,
  });
};

const getAssetById = (req, res) => {
  const asset = assetService.getAssetById(req.params.id);

  if (!asset) {
    return res.status(404).json({
      success: false,
      message: "Asset not found",
    });
  }

  res.json({
    success: true,
    asset,
  });
};

const createAsset = (req, res) => {
  const { id, type, owner } = req.body;

  const asset = assetService.createAsset({
    id,
    type,
    owner,
  });

  res.status(201).json({
    success: true,
    message: "Asset created successfully",
    asset,
  });
};

const updateAsset = (req, res) => {
  const asset = assetService.updateAsset(
    req.params.id,
    req.body
  );

  if (!asset) {
    return res.status(404).json({
      success: false,
      message: "Asset not found",
    });
  }

  res.json({
    success: true,
    message: "Asset updated successfully",
    asset,
  });
};

const deleteAsset = (req, res) => {
  const asset = assetService.deleteAsset(req.params.id);

  if (!asset) {
    return res.status(404).json({
      success: false,
      message: "Asset not found",
    });
  }

  res.json({
    success: true,
    message: "Asset deleted successfully",
    asset,
  });
};

module.exports = {
  getAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
};