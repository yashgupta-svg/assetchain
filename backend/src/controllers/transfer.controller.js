const transferService = require("../services/transfer.service");

const getTransfers = (req, res) => {
  const transfers = transferService.getAllTransfers();

  res.json({
    success: true,
    count: transfers.length,
    transfers,
  });
};

const getTransferById = (req, res) => {
  const transfer = transferService.getTransferById(req.params.id);

  if (!transfer) {
    return res.status(404).json({
      success: false,
      message: "Transfer not found",
    });
  }

  res.json({
    success: true,
    transfer,
  });
};

const createTransfer = (req, res) => {
  const {
    id,
    assetId,
    currentOwner,
    newOwner,
    reason,
  } = req.body;

  if (!assetId || !currentOwner || !newOwner) {
    return res.status(400).json({
      success: false,
      message: "Asset ID, current owner and new owner are required",
    });
  }

  if (currentOwner === newOwner) {
    return res.status(400).json({
      success: false,
      message: "New owner must be different from current owner",
    });
  }

  const transfer = transferService.createTransfer({
    id,
    assetId,
    currentOwner,
    newOwner,
    reason,
  });

  res.status(201).json({
    success: true,
    message: "Transfer request created successfully",
    transfer,
  });
};

const updateTransferStatus = (req, res) => {
  const { status } = req.body;

  const allowedStatuses = [
    "APPROVED",
    "REJECTED",
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid transfer status",
    });
  }

  const transfer = transferService.updateTransferStatus(
    req.params.id,
    status
  );

  if (!transfer) {
    return res.status(404).json({
      success: false,
      message: "Transfer not found",
    });
  }

  res.json({
    success: true,
    message: `Transfer ${status.toLowerCase()} successfully`,
    transfer,
  });
};

module.exports = {
  getTransfers,
  getTransferById,
  createTransfer,
  updateTransferStatus,
};