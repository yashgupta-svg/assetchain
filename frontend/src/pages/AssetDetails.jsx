import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function AssetDetails() {
  const { id } = useParams();

  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAsset = async () => {
    try {
      setLoading(true);

      const response = await api.get(`/assets/${id}`);

      setAsset(response.data.asset);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load asset"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAsset();
  }, [id]);

  if (loading) {
    return (
      <div className="page">
        <p>Loading asset...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="error-message">
          {error}
        </div>

        <Link to="/assets" className="view-btn">
          Back to Assets
        </Link>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="page">
        <p>Asset not found.</p>
      </div>
    );
  }

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Asset Details</h1>
          <p>Blockchain asset information</p>
        </div>

        <Link
          to={`/assets/${asset.id}/transfer`}
          className="primary-btn"
        >
          Transfer Asset
        </Link>
      </div>

      <div className="card">

        <h2>{asset.id}</h2>

        <div className="details-grid">

          <div>
            <strong>Asset ID</strong>
            <p>{asset.id}</p>
          </div>

          <div>
            <strong>Type</strong>
            <p>{asset.type}</p>
          </div>

          <div>
            <strong>Current Owner</strong>
            <p>{asset.owner}</p>
          </div>

          <div>
            <strong>Status</strong>
            <p>
              <span className="status-badge">
                {asset.status}
              </span>
            </p>
          </div>

          <div>
            <strong>Created At</strong>
            <p>
              {new Date(
                asset.createdAt
              ).toLocaleString()}
            </p>
          </div>

        </div>

      </div>

      <div className="card">

        <h2>Blockchain Information</h2>

        <div className="details-grid">

          <div>
            <strong>Network</strong>
            <p>AssetChain</p>
          </div>

          <div>
            <strong>Channel</strong>
            <p>mychannel</p>
          </div>

          <div>
            <strong>Validation</strong>
            <p>
              <span className="status-badge">
                VALID
              </span>
            </p>
          </div>

          <div>
            <strong>Transaction ID</strong>
            <p>Pending Fabric integration</p>
          </div>

          <div>
            <strong>Block Number</strong>
            <p>Pending Fabric integration</p>
          </div>

        </div>

      </div>

      <div className="card">

        <h2>Ownership History</h2>

        <div className="history-item">
          <strong>{asset.owner}</strong>

          <span>
            Current Owner
          </span>

          <small>
            Asset created:{" "}
            {new Date(
              asset.createdAt
            ).toLocaleString()}
          </small>
        </div>

      </div>

    </div>
  );
}

export default AssetDetails;