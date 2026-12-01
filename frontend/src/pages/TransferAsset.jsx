import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function TransferAsset() {
  const { id } = useParams();

  const [form, setForm] = useState({
    assetId: id || "",
    currentOwner: "",
    newOwner: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const transferId = `TR-${Date.now()}`;

      const response = await api.post("/transfers", {
        id: transferId,
        assetId: form.assetId,
        currentOwner: form.currentOwner,
        newOwner: form.newOwner,
        reason: form.reason,
      });

      setSuccess(
        `Transfer request ${response.data.transfer.id} created successfully.`
      );

      setForm({
        assetId: id || "",
        currentOwner: "",
        newOwner: "",
        reason: "",
      });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to create transfer request"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">

      <div className="page-header">

        <div>
          <h1>Transfer Asset</h1>
          <p>Request ownership transfer</p>
        </div>

        <Link
          to="/assets"
          className="view-btn"
        >
          Back to Assets
        </Link>

      </div>

      {success && (
        <div className="approved-message">
          {success}
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="card">

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Asset ID</label>

            <input
              type="text"
              name="assetId"
              value={form.assetId}
              onChange={handleChange}
              placeholder="A1001"
              required
            />

          </div>

          <div className="form-group">

            <label>Current Owner</label>

            <input
              type="text"
              name="currentOwner"
              value={form.currentOwner}
              onChange={handleChange}
              placeholder="Company A"
              required
            />

          </div>

          <div className="form-group">

            <label>New Owner</label>

            <input
              type="text"
              name="newOwner"
              value={form.newOwner}
              onChange={handleChange}
              placeholder="Company B"
              required
            />

          </div>

          <div className="form-group">

            <label>Transfer Reason</label>

            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Enter reason for transfer"
              rows="4"
            />

          </div>

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading
              ? "Submitting..."
              : "Submit Transfer Request"}
          </button>

        </form>

      </div>

      <div className="card">

        <h2>Transfer Flow</h2>

        <div className="audit-flow">

          <div className="audit-box">
            User Request
          </div>

          <span>→</span>

          <div className="audit-box">
            Backend API
          </div>

          <span>→</span>

          <div className="audit-box">
            RBAC
          </div>

          <span>→</span>

          <div className="audit-box">
            Approval
          </div>

          <span>→</span>

          <div className="audit-box">
            Fabric
          </div>

        </div>

      </div>

    </div>
  );
}

export default TransferAsset;