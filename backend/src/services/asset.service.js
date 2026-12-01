const assets = [];

const getAllAssets = () => {
  return assets;
};

const getAssetById = (id) => {
  return assets.find((asset) => asset.id === id);
};

const createAsset = (assetData) => {
  const asset = {
    id: assetData.id,
    type: assetData.type,
    owner: assetData.owner,
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
  };

  assets.push(asset);

  return asset;
};

const updateAsset = (id, assetData) => {
  const asset = getAssetById(id);

  if (!asset) {
    return null;
  }

  if (assetData.type !== undefined) {
    asset.type = assetData.type;
  }

  if (assetData.owner !== undefined) {
    asset.owner = assetData.owner;
  }

  if (assetData.status !== undefined) {
    asset.status = assetData.status;
  }

  return asset;
};

const deleteAsset = (id) => {
  const index = assets.findIndex((asset) => asset.id === id);

  if (index === -1) {
    return null;
  }

  const deletedAsset = assets.splice(index, 1);

  return deletedAsset[0];
};

module.exports = {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
};