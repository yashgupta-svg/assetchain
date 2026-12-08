import { useEffect, useState } from "react";
import api from "../services/api";

import {
  CheckCircle2,
  XCircle,
  Clock3,
  ArrowLeftRight,
  UserRound,
  Coins,
  FileText,
  AlertCircle,
} from "lucide-react";

function Approvals() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadApprovals();
  }, []);

  const loadApprovals = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/approvals");

      setApprovals(
        response.data.approvals ||
          response.data ||
          []
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load approval requests"
      );
    } finally {
      setLoading(false);
    }
  };

 const handleApprove = async (id) => {
  try {
    setActionLoading(id);
    setError("");
    setSuccess("");

    await api.put(`/approvals/${id}/status`, {
      status: "APPROVED",
    });

    setSuccess("Transfer request approved successfully.");

    await loadApprovals();
  } catch (error) {
    setError(
      error.response?.data?.message ||
        "Failed to approve transfer request"
    );
  } finally {
    setActionLoading(null);
  }
};

 const handleReject = async (id) => {
  try {
    setActionLoading(id);
    setError("");
    setSuccess("");

    await api.put(`/approvals/${id}/status`, {
      status: "REJECTED",
    });

    setSuccess("Transfer request rejected.");

    await loadApprovals();
  } catch (error) {
    setError(
      error.response?.data?.message ||
        "Failed to reject transfer request"
    );
  } finally {
    setActionLoading(null);
  }
};
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Approvals
          </h1>

          <p className="mt-2 text-sm text-slate-500 md:text-[15px]">
            Review and approve asset transfer requests.
          </p>
        </div>

        {/* SUCCESS */}
        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle size={20} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* SUMMARY */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

          <SummaryCard
            icon={Clock3}
            title="Pending Requests"
            value={approvals.filter(
              (item) =>
                String(item.status || "").toLowerCase() ===
                "pending"
            ).length}
          />

          <SummaryCard
            icon={ArrowLeftRight}
            title="Total Requests"
            value={approvals.length}
          />

          <SummaryCard
            icon={CheckCircle2}
            title="Ready for Review"
            value={approvals.filter(
              (item) =>
                String(item.status || "").toLowerCase() ===
                  "pending" ||
                !item.status
            ).length}
          />

        </div>

        {/* APPROVAL LIST */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">

          <div className="border-b border-slate-200 px-5 py-5 md:px-7">
            <h2 className="text-lg font-extrabold text-slate-900">
              Transfer Requests
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review requests submitted by users.
            </p>
          </div>

          {loading ? (
            <div className="flex min-h-[250px] items-center justify-center">
              <div className="text-sm font-semibold text-slate-500">
                Loading approval requests...
              </div>
            </div>
          ) : approvals.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                <CheckCircle2
                  size={28}
                  className="text-slate-400"
                />
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                No pending requests
              </h3>

              <p className="mt-1 max-w-md text-sm text-slate-500">
                There are currently no asset transfer requests waiting
                for approval.
              </p>

            </div>
          ) : (
            <div className="divide-y divide-slate-200">

              {approvals.map((approval) => {

                const status =
                  String(
                    approval.status || "pending"
                  ).toLowerCase();

                const isPending =
                  status === "pending";

                const requestId =
                  approval.id ||
                  approval._id ||
                  approval.transferId;

                return (
                  <div
                    key={requestId}
                    className="p-5 md:p-7"
                  >

                    {/* TOP */}
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">

                      <div className="flex items-start gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                          <ArrowLeftRight size={24} />
                        </div>

                        <div>
                          <h3 className="text-base font-extrabold text-slate-900">
                            Asset Transfer Request
                          </h3>

                          <p className="mt-1 text-xs text-slate-500">
                            Request ID:{" "}
                            <span className="font-semibold text-slate-700">
                              {requestId}
                            </span>
                          </p>
                        </div>

                      </div>

                      {/* STATUS */}
                      <StatusBadge status={status} />

                    </div>

                    {/* DETAILS */}
                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

                      <Detail
                        icon={Coins}
                        label="Asset ID"
                        value={approval.assetId || "-"}
                      />

                      <Detail
                        icon={UserRound}
                        label="Current Owner"
                        value={approval.currentOwner || "-"}
                      />

                      <Detail
                        icon={UserRound}
                        label="New Owner"
                        value={approval.newOwner || "-"}
                      />

                      <Detail
                        icon={FileText}
                        label="Reason"
                        value={approval.reason || "Not provided"}
                      />

                    </div>

                    {/* ACTIONS */}
                    {isPending && (
                      <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row">

                        <button
                          type="button"
                          disabled={actionLoading === requestId}
                          onClick={() =>
                            handleReject(requestId)
                          }
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <XCircle size={18} />

                          {actionLoading === requestId
                            ? "Processing..."
                            : "Reject"}
                        </button>

                        <button
                          type="button"
                          disabled={actionLoading === requestId}
                          onClick={() =>
                            handleApprove(requestId)
                          }
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 px-6 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:from-emerald-700 hover:to-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <CheckCircle2 size={18} />

                          {actionLoading === requestId
                            ? "Approving..."
                            : "Approve Transfer"}
                        </button>

                      </div>
                    )}

                  </div>
                );
              })}

            </div>
          )}

        </div>

        {/* FLOW */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.05)] md:p-7">

          <h2 className="text-lg font-extrabold text-slate-900">
            Approval Flow
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            How a transfer request moves through AssetChain.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-5">

            <FlowStep
              number="01"
              title="User Request"
            />

            <FlowStep
              number="02"
              title="Backend API"
            />

            <FlowStep
              number="03"
              title="RBAC Check"
            />

            <FlowStep
              number="04"
              title="Manager/Admin Approval"
            />

            <FlowStep
              number="05"
              title="Fabric Transaction"
            />

          </div>

        </div>

      </div>
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.05)]">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-semibold text-slate-500">
            {title}
          </p>

          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {value}
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon size={24} />
        </div>

      </div>

    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">

      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-400">
        <Icon size={15} />
        {label}
      </div>

      <p className="mt-2 break-words text-sm font-bold text-slate-800">
        {value}
      </p>

    </div>
  );
}

function StatusBadge({ status }) {
  if (status === "approved") {
    return (
      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
        <CheckCircle2 size={15} />
        APPROVED
      </span>
    );
  }

  if (status === "rejected") {
    return (
      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700">
        <XCircle size={15} />
        REJECTED
      </span>
    );
  }

  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
      <Clock3 size={15} />
      PENDING
    </span>
  );
}

function FlowStep({
  number,
  title,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-center">

      <div className="text-xs font-extrabold text-blue-600">
        {number}
      </div>

      <div className="mt-1 text-sm font-bold text-slate-800">
        {title}
      </div>

    </div>
  );
}

export default Approvals;