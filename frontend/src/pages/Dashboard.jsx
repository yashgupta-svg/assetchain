import { useEffect, useState } from "react";
import {
  Boxes,
  Clock3,
  ArrowLeftRight,
  Blocks,
  Activity,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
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

      setTransactions(blocks.slice(0, 5));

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
      <div className="page flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <Loader2
            size={32}
            className="animate-spin text-blue-600"
          />
          <p className="text-sm font-medium">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Assets",
      value: stats.assets,
      icon: Boxes,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      description: "Registered assets",
    },
    {
      title: "Pending Approvals",
      value: stats.approvals,
      icon: Clock3,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      description: "Require attention",
    },
    {
      title: "Transfers",
      value: stats.transfers,
      icon: ArrowLeftRight,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      description: "Asset transfers",
    },
    {
      title: "Blockchain Transactions",
      value: stats.transactions,
      icon: Blocks,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      description: "Network activity",
    },
  ];

  return (
    <div className="page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <Activity
                size={25}
                className="text-blue-600"
              />
            </div>

            <div>
              <h1>AssetChain</h1>

              <p>
                Blockchain Asset Management System
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
          <CheckCircle2 size={17} />
          Network Active
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="card transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {stat.description}
                  </p>
                </div>

                <div
                  className={`rounded-xl p-3 ${stat.iconBg}`}
                >
                  <Icon
                    size={23}
                    className={stat.iconColor}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ACTIVITY */}
      <div className="card mt-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Activity
                size={20}
                className="text-blue-600"
              />

              <h2 className="mb-0">
                Recent Blockchain Transactions
              </h2>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              Latest activity recorded on the
              AssetChain network
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Live Activity
          </div>
        </div>

        {transactions.length === 0 ? (
          <div className="py-12 text-center">
            <Blocks
              size={42}
              className="mx-auto mb-3 text-gray-300"
            />

            <p className="font-medium text-gray-600">
              No blockchain transactions found.
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Network activity will appear here.
            </p>
          </div>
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
                        <div className="flex items-center gap-2">
                          <div className="rounded-lg bg-gray-100 p-2">
                            <Blocks
                              size={15}
                              className="text-gray-600"
                            />
                          </div>

                          <code className="max-w-[180px] truncate">
                            {
                              transaction.transactionId
                            }
                          </code>
                        </div>
                      </td>

                      <td>
                        <span className="font-medium text-gray-800">
                          {transaction.assetId}
                        </span>
                      </td>

                      <td>
                        <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                          {transaction.action}
                        </span>
                      </td>

                      <td>
                        {transaction.user}
                      </td>

                      <td>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                          <CheckCircle2 size={13} />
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

      {/* SYSTEM OVERVIEW */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <Boxes
                size={21}
                className="text-blue-600"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Asset Management
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Track and manage blockchain assets
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3">
              <ArrowLeftRight
                size={21}
                className="text-purple-600"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Secure Transfers
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Transfer ownership securely
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3">
              <Blocks
                size={21}
                className="text-green-600"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Blockchain Network
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Immutable transaction records
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;