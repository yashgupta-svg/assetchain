const approvals = [];

const getAllApprovals = () => {
  return approvals;
};

const getApprovalById = (id) => {
  return approvals.find((approval) => approval.id === id);
};

const createApproval = (approvalData) => {
  const approval = {
    id: approvalData.id,
    transferId: approvalData.transferId,
    assetId: approvalData.assetId,
    currentOwner: approvalData.currentOwner,
    newOwner: approvalData.newOwner,
    requestedBy: approvalData.requestedBy,
    reason: approvalData.reason,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };

  approvals.push(approval);

  return approval;
};

const updateApprovalStatus = (id, status) => {
  const approval = getApprovalById(id);

  if (!approval) {
    return null;
  }

  approval.status = status;

  return approval;
};

module.exports = {
  getAllApprovals,
  getApprovalById,
  createApproval,
  updateApprovalStatus,
};