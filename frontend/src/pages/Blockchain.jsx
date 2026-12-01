import { useEffect, useState } from "react";
import api from "../services/api";

function Blockchain() {
  const [network, setNetwork] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBlockchain = async () => {
    try {
      setLoading(true);

      const [networkResponse, blocksResponse] =
        await Promise.all([
          api.get("/blockchain/network"),
          api.get("/blockchain/blocks"),
        ]);

      setNetwork(networkResponse.data.network);
      setBlocks(blocksResponse.data.blocks);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load blockchain data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlockchain();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <p>Loading blockchain data...</p>
      </div>
    );
  }

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Blockchain</h1>
          <p>
            Hyperledger Fabric network information
          </p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {network && (
        <div className="card">

          <h2>Network Information</h2>

          <div className="details-grid">

            <div>
              <strong>Network</strong>
              <p>{network.network}</p>
            </div>

            <div>
              <strong>Channel</strong>
              <p>{network.channel}</p>
            </div>

            <div>
              <strong>Organizations</strong>
              <p>
                {network.organizations.join(", ")}
              </p>
            </div>

            <div>
              <strong>Consensus</strong>
              <p>{network.consensus}</p>
            </div>

            <div>
              <strong>Chaincode</strong>
              <p>{network.chaincode}</p>
            </div>

          </div>

        </div>
      )}

      <div className="card">

        <h2>Recent Blockchain Blocks</h2>

        {blocks.length === 0 ? (
          <p>No blockchain blocks found.</p>
        ) : (
          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Block</th>
                  <th>Transaction ID</th>
                  <th>Asset ID</th>
                  <th>Action</th>
                  <th>User</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {blocks.map((block) => (
                  <tr key={block.blockNumber}>

                    <td>
                      #{block.blockNumber}
                    </td>

                    <td>
                      {block.transactionId}
                    </td>

                    <td>
                      {block.assetId}
                    </td>

                    <td>
                      {block.action}
                    </td>

                    <td>
                      {block.user}
                    </td>

                    <td>
                      <span className="status-badge">
                        {block.status}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

      <div className="card">

        <h2>Blockchain Transaction Flow</h2>

        <div className="audit-flow">

          <div className="audit-box">
            React
          </div>

          <span>→</span>

          <div className="audit-box">
            Backend API
          </div>

          <span>→</span>

          <div className="audit-box">
            Fabric Gateway
          </div>

          <span>→</span>

          <div className="audit-box">
            Peer
          </div>

          <span>→</span>

          <div className="audit-box">
            Orderer
          </div>

          <span>→</span>

          <div className="audit-box">
            Ledger
          </div>

        </div>

      </div>

    </div>
  );
}

export default Blockchain;