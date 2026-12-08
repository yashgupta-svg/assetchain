const approvalService = require("../services/approval.service");
const transferService = require("../services/transfer.service");
const assetService = require("../services/asset.service");
const getApprovals = (req, res) => {
  const approvals = approvalService.getAllApprovals();

  res.json({
    success: true,
    count: approvals.length,
    approvals,
  });
};

const getApprovalById = (req, res) => {
  const approval = approvalService.getApprovalById(req.params.id);

  if (!approval) {
    return res.status(404).json({
      success: false,
      message: "Approval not found",
    });
  }

  res.json({
    success: true,
    approval,
  });
};

const createApproval = (req, res) => {
  const {
    id,
    transferId,
    assetId,
    requestedBy,
    reason,
  } = req.body;

  const approval = approvalService.createApproval({
    id,
    transferId,
    assetId,
    requestedBy,
    reason,
  });

  res.status(201).json({
    success: true,
    message: "Approval request created successfully",
    approval,
  });
};

const updateApprovalStatus = (req, res) => {
  const { status } = req.body;

  const allowedStatuses = [
    "APPROVED",
    "REJECTED",
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid approval status",
    });
  }

  const approval = approvalService.getApprovalById(req.params.id);

  if (!approval) {
    return res.status(404).json({
      success: false,
      message: "Approval not found",
    });
  }

  // Update approval
  approval.status = status;

  // If approved, update transfer and asset owner
  if (status === "APPROVED") {

    // Update transfer status
    transferService.updateTransferStatus(
      approval.transferId,
      "APPROVED"
    );

    // Change asset owner
    const asset = assetService.updateAsset(
      approval.assetId,
      {
        owner: approval.newOwner,
      }
    );

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }
  }

  // If rejected, update transfer as rejected
  if (status === "REJECTED") {
    transferService.updateTransferStatus(
      approval.transferId,
      "REJECTED"
    );
  }

  res.json({
    success: true,
    message: `Approval ${status.toLowerCase()} successfully`,
    approval,
  });
};
module.exports = {
  getApprovals,
  getApprovalById,
  createApproval,
  updateApprovalStatus,
};