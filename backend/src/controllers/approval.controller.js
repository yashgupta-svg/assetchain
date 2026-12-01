const approvalService = require("../services/approval.service");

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

  const approval = approvalService.updateApprovalStatus(
    req.params.id,
    status
  );

  if (!approval) {
    return res.status(404).json({
      success: false,
      message: "Approval not found",
    });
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