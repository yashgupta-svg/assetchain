import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    assets: 0,
    approvals: 0,
    transfers: 0,
    transactions: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [
        assetsResponse,
        approvalsResponse,
        transfersResponse,
        blocksResponse,
      ] = await Promise.all([
        api.get("/assets"),
        api.get("/approvals"),
        api.get("/transfers"),
        api.get("/blockchain/blocks"),
      ]);

      const assets =
        assetsResponse.data.assets || [];

      const approvals =
        approvalsResponse.data.approvals || [];

      const transfers =
        transfersResponse.data.transfers || [];

      const blocks =
        blocksResponse.data.blocks || [];

      setStats({
        assets: assets.length,
        approvals: approvals.filter(
          (item) => item.status === "PENDING"
        ).length,
        transfers: transfers.length,
        transactions: blocks.length,
      });

      setTransactions(
        blocks.slice(0, 5)
      );

      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>AssetChain</h1>
          <p>
            Blockchain Asset Management System
          </p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="cards">

        <div className="card">
          <div className="card-title">
            Total Assets
          </div>

          <div className="card-value">
            {stats.assets}
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            Pending Approvals
          </div>

          <div className="card-value">
            {stats.approvals}
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            Transfers
          </div>

          <div className="card-value">
            {stats.transfers}
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            Blockchain Transactions
          </div>

          <div className="card-value">
            {stats.transactions}
          </div>
        </div>

      </div>

      <div className="card">

        <div className="section-header">
          <div>
            <h2>
              Recent Blockchain Transactions
            </h2>

            <p>
              Latest activity recorded on the
              AssetChain network
            </p>
          </div>
        </div>

        {transactions.length === 0 ? (
          <p>
            No blockchain transactions found.
          </p>
        ) : (
          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Asset</th>
                  <th>Action</th>
                  <th>User</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {transactions.map(
                  (transaction) => (
                    <tr
                      key={
                        transaction.transactionId
                      }
                    >

                      <td>
                        <code>
                          {
                            transaction.transactionId
                          }
                        </code>
                      </td>

                      <td>
                        {transaction.assetId}
                      </td>

                      <td>
                        {transaction.action}
                      </td>

                      <td>
                        {transaction.user}
                      </td>

                      <td>
                        <span className="status-badge">
                          {transaction.status}
                        </span>
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Dashboard;