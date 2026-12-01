import { useEffect, useState } from "react";
import api from "../services/api";

function Approvals() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadApprovals = async () => {
    try {
      setLoading(true);

      const response = await api.get("/approvals");

      setApprovals(response.data.approvals);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load approvals"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApprovals();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/approvals/${id}/status`, {
        status,
      });

      loadApprovals();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to update approval"
      );
    }
  };

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Approvals</h1>
          <p>Manage asset transfer approval requests</p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card">
          <p>Loading approvals...</p>
        </div>
      ) : approvals.length === 0 ? (
        <div className="card">
          <p>No approval requests found.</p>
        </div>
      ) : (
        <div className="approval-list">

          {approvals.map((approval) => (
            <div
              className="approval-card"
              key={approval.id}
            >

              <div className="approval-top">

                <div>
                  <span className="request-id">
                    {approval.id}
                  </span>

                  <h2>
                    {approval.assetId}
                  </h2>
                </div>

                <span
                  className={
                    approval.status === "APPROVED"
                      ? "status-approved"
                      : approval.status === "REJECTED"
                      ? "status-rejected"
                      : "status-pending"
                  }
                >
                  {approval.status}
                </span>

              </div>

              <div className="approval-info">

                <p>
                  <strong>Transfer ID:</strong>{" "}
                  {approval.transferId}
                </p>

                <p>
                  <strong>Requested By:</strong>{" "}
                  {approval.requestedBy}
                </p>

                <p>
                  <strong>Reason:</strong>{" "}
                  {approval.reason || "No reason provided"}
                </p>

              </div>

              {approval.status === "PENDING" && (
                <div className="approval-actions">

                  <button
                    className="approve-btn"
                    onClick={() =>
                      updateStatus(
                        approval.id,
                        "APPROVED"
                      )
                    }
                  >
                    Approve Transfer
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() =>
                      updateStatus(
                        approval.id,
                        "REJECTED"
                      )
                    }
                  >
                    Reject
                  </button>

                </div>
              )}

              {approval.status === "APPROVED" && (
                <div className="approved-message">
                  Transfer approved successfully.
                </div>
              )}

              {approval.status === "REJECTED" && (
                <div className="rejected-message">
                  Transfer request rejected.
                </div>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Approvals;