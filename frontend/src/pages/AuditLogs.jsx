import { useEffect, useState } from "react";
import api from "../services/api";

function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAuditLogs = async () => {
    try {
      setLoading(true);

      const response = await api.get("/blockchain/blocks");

      const auditLogs = response.data.blocks.map((block) => ({
        id: block.transactionId,
        blockNumber: block.blockNumber,
        assetId: block.assetId,
        action: block.action,
        user: block.user,
        status: block.status,
      }));

      setLogs(auditLogs);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load audit logs"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAuditLogs();
  }, []);

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Audit Logs</h1>
          <p>
            Blockchain-based activity and transaction history
          </p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="card">

        <h2>Transaction Audit Trail</h2>

        {loading ? (
          <p>Loading audit logs...</p>
        ) : logs.length === 0 ? (
          <p>No audit logs found.</p>
        ) : (
          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Block</th>
                  <th>Asset ID</th>
                  <th>Action</th>
                  <th>User</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {logs.map((log) => (
                  <tr key={log.id}>

                    <td>
                      <code>{log.id}</code>
                    </td>

                    <td>
                      #{log.blockNumber}
                    </td>

                    <td>
                      {log.assetId}
                    </td>

                    <td>
                      {log.action}
                    </td>

                    <td>
                      {log.user}
                    </td>

                    <td>
                      <span className="status-badge">
                        {log.status}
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

        <h2>Audit Flow</h2>

        <div className="audit-flow">

          <div className="audit-box">
            User Action
          </div>

          <span>→</span>

          <div className="audit-box">
            Backend
          </div>

          <span>→</span>

          <div className="audit-box">
            Fabric
          </div>

          <span>→</span>

          <div className="audit-box">
            Block
          </div>

          <span>→</span>

          <div className="audit-box">
            Immutable Ledger
          </div>

        </div>

      </div>

    </div>
  );
}

export default AuditLogs;