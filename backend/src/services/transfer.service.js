const transfers = [];

const getAllTransfers = () => {
  return transfers;
};

const getTransferById = (id) => {
  return transfers.find((transfer) => transfer.id === id);
};

const createTransfer = (transferData) => {
  const transfer = {
    id: transferData.id,
    assetId: transferData.assetId,
    currentOwner: transferData.currentOwner,
    newOwner: transferData.newOwner,
    reason: transferData.reason,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };

  transfers.push(transfer);

  return transfer;
};

const updateTransferStatus = (id, status) => {
  const transfer = getTransferById(id);

  if (!transfer) {
    return null;
  }

  transfer.status = status;

  return transfer;
};

module.exports = {
  getAllTransfers,
  getTransferById,
  createTransfer,
  updateTransferStatus,
};