
import { useEffect, useState } from "react";
import api from "../services/api";
import {
  History,
  ShieldCheck,
  UserRound,
  ArrowRight,
  Blocks,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  Hash,
  FileSearch,
  X,
} from "lucide-react";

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

  const getStatusStyle = (status) => {
    const value = String(status || "").toUpperCase();

    if (
      ["VALID", "SUCCESS", "COMMITTED"].includes(value)
    ) {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }

    if (
      ["FAILED", "INVALID", "REJECTED"].includes(value)
    ) {
      return "bg-red-50 text-red-700 border-red-200";
    }

    return "bg-slate-100 text-slate-600 border-slate-200";
  };

  const flowSteps = [
    { title: "User Action", icon: UserRound },
    { title: "Backend", icon: ShieldCheck },
    { title: "Fabric", icon: Blocks },
    { title: "Block", icon: History },
    { title: "Immutable Ledger", icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
                <History size={23} />
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Audit Logs
              </h1>
            </div>

            <p className="text-sm text-slate-500 md:text-base">
              Blockchain-based activity and transaction history
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <ShieldCheck size={17} />
            {logs.length} Transactions
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <div className="flex items-center gap-2">
              <AlertCircle size={18} />
              {error}
            </div>

            <button
              onClick={() => setError("")}
              className="rounded-lg p-1 hover:bg-red-100"
              aria-label="Close error"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* AUDIT TABLE */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* CARD HEADER */}
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 md:px-6">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <History size={21} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Transaction Audit Trail
              </h2>

              <p className="text-sm text-slate-500">
                Complete blockchain transaction history
              </p>
            </div>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20">
              <LoaderCircle
                size={34}
                className="animate-spin text-blue-600"
              />

              <p className="text-sm font-medium text-slate-500">
                Loading audit logs...
              </p>
            </div>
          ) : logs.length === 0 ? (
            /* EMPTY STATE */
            <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
              <div className="mb-4 rounded-2xl bg-slate-100 p-4 text-slate-400">
                <FileSearch size={36} />
              </div>

              <h3 className="text-lg font-semibold text-slate-700">
                No audit logs found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Blockchain transactions will appear here.
              </p>
            </div>
          ) : (
            /* TABLE */
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-slate-50">
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Transaction ID</th>
                    <th className="px-5 py-4">Block</th>
                    <th className="px-5 py-4">Asset ID</th>
                    <th className="px-5 py-4">Action</th>
                    <th className="px-5 py-4">User</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {logs.map((log) => {
                    const status = String(
                      log.status || ""
                    ).toUpperCase();

                    return (
                      <tr
                        key={log.id}
                        className="transition-colors hover:bg-slate-50"
                      >
                        {/* TRANSACTION ID */}
                        <td className="px-5 py-4">
                          <span className="inline-block max-w-[220px] truncate rounded-lg bg-blue-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-blue-700">
                            {log.id}
                          </span>
                        </td>

                        {/* BLOCK */}
                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
                            <Hash size={13} />
                            {log.blockNumber}
                          </span>
                        </td>

                        {/* ASSET */}
                        <td className="px-5 py-4">
                          <span className="font-semibold text-slate-800">
                            {log.assetId}
                          </span>
                        </td>

                        {/* ACTION */}
                        <td className="px-5 py-4">
                          <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                            {log.action}
                          </span>
                        </td>

                        {/* USER */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-slate-100 p-1.5 text-slate-500">
                              <UserRound size={15} />
                            </div>

                            <span className="text-sm font-medium text-slate-700">
                              {log.user}
                            </span>
                          </div>
                        </td>

                        {/* STATUS */}
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                              log.status
                            )}`}
                          >
                            {["VALID", "SUCCESS", "COMMITTED"].includes(
                              status
                            ) && <CheckCircle2 size={14} />}

                            {["FAILED", "INVALID", "REJECTED"].includes(
                              status
                            ) && <AlertCircle size={14} />}

                            {log.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* AUDIT FLOW */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">

          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
              <Blocks size={21} />
            </div>

            <h2 className="text-lg font-bold text-slate-900">
              Audit Flow
            </h2>
          </div>

          <p className="mb-8 text-sm text-slate-500">
            How user activities become immutable blockchain records.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="flex items-center gap-3 md:gap-4"
                >
                  <div className="flex min-w-[125px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5 transition-all hover:border-blue-300 hover:bg-blue-50 md:min-w-[155px]">
                    <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                      <Icon size={23} />
                    </div>

                    <span className="text-center text-sm font-semibold text-slate-700">
                      {step.title}
                    </span>
                  </div>

                  {index < flowSteps.length - 1 && (
                    <ArrowRight
                      size={19}
                      className="hidden text-slate-400 md:block"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

export default AuditLogs;
