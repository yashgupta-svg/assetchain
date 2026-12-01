import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Assets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    id: "",
    type: "",
    owner: "",
  });

  const loadAssets = async () => {
    try {
      setLoading(true);

      const response = await api.get("/assets");

      setAssets(response.data.assets);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load assets"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const createAsset = async (e) => {
    e.preventDefault();

    try {
      await api.post("/assets", form);

      setForm({
        id: "",
        type: "",
        owner: "",
      });

      loadAssets();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to create asset"
      );
    }
  };

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Asset Registry</h1>
          <p>Manage blockchain-registered assets</p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="card">

        <h2>Create Asset</h2>

        <form onSubmit={createAsset}>

          <div className="form-row">

            <div className="form-group">
              <label>Asset ID</label>

              <input
                name="id"
                value={form.id}
                onChange={handleChange}
                placeholder="A1004"
                required
              />
            </div>

            <div className="form-group">
              <label>Asset Type</label>

              <input
                name="type"
                value={form.type}
                onChange={handleChange}
                placeholder="Laptop"
                required
              />
            </div>

            <div className="form-group">
              <label>Owner</label>

              <input
                name="owner"
                value={form.owner}
                onChange={handleChange}
                placeholder="Company A"
                required
              />
            </div>

          </div>

          <button type="submit" className="primary-btn">
            Create Asset
          </button>

        </form>

      </div>

      <div className="card">

        <h2>Registered Assets</h2>

        {loading ? (
          <p>Loading assets...</p>
        ) : assets.length === 0 ? (
          <p>No assets found.</p>
        ) : (
          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Asset ID</th>
                  <th>Type</th>
                  <th>Owner</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {assets.map((asset) => (
                  <tr key={asset.id}>

                    <td>{asset.id}</td>

                    <td>{asset.type}</td>

                    <td>{asset.owner}</td>

                    <td>
                      <span className="status-badge">
                        {asset.status}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        asset.createdAt
                      ).toLocaleString()}
                    </td>

                    <td>
                      <Link
                        to={`/assets/${asset.id}`}
                        className="view-btn"
                      >
                        View
                      </Link>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Assets;