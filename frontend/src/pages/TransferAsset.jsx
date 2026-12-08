
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  X,
  LoaderCircle,
  ArrowLeftRight,
  UserRound,
  FileText,
  Package,
  Send,
  ShieldCheck,
  Blocks,
  Server,
  ClipboardCheck,
} from "lucide-react";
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

  const flowSteps = [
    { number: "01", title: "User Request", icon: Send },
    { number: "02", title: "Backend API", icon: Server },
    { number: "03", title: "RBAC", icon: ShieldCheck },
    { number: "04", title: "Approval", icon: ClipboardCheck },
    { number: "05", title: "Fabric", icon: Blocks },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-7 p-4 sm:p-6 lg:p-8">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
              <ArrowLeftRight size={23} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Transfer Asset
            </h1>
          </div>

          <p className="text-sm text-slate-500">
            Request ownership transfer for an existing asset.
          </p>
        </div>

        <Link
          to="/assets"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
        >
          <ArrowLeft size={17} />
          Back to Assets
        </Link>
      </div>

      {/* SUCCESS */}
      {success && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={21} className="shrink-0" />
            <span className="font-medium">{success}</span>
          </div>

          <button
            type="button"
            onClick={() => setSuccess("")}
            className="rounded-lg p-1 hover:bg-emerald-100"
            aria-label="Dismiss success message"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700">
          <div className="flex items-center gap-3">
            <AlertCircle size={21} className="shrink-0" />
            <span className="font-medium">{error}</span>
          </div>

          <button
            type="button"
            onClick={() => setError("")}
            className="rounded-lg p-1 hover:bg-red-100"
            aria-label="Dismiss error message"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* TRANSFER FORM */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* CARD HEADER */}
        <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <ArrowLeftRight size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Ownership Transfer
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter the details required to initiate a transfer.
              </p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-7">

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Asset ID */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Asset ID
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <Package size={19} className="ml-4 shrink-0 text-slate-400" />

                <input
                  type="text"
                  name="assetId"
                  value={form.assetId}
                  onChange={handleChange}
                  placeholder="A1001"
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Current Owner */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Current Owner
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <UserRound size={19} className="ml-4 shrink-0 text-slate-400" />

                <input
                  type="text"
                  name="currentOwner"
                  value={form.currentOwner}
                  onChange={handleChange}
                  placeholder="Company A"
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* New Owner */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                New Owner
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <UserRound size={19} className="ml-4 shrink-0 text-slate-400" />

                <input
                  type="text"
                  name="newOwner"
                  value={form.newOwner}
                  onChange={handleChange}
                  placeholder="Company B"
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Transfer Reason */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Transfer Reason
              </label>

              <div className="flex items-start rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <FileText size={19} className="ml-4 mt-4 shrink-0 text-slate-400" />

                <textarea
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  placeholder="Enter reason for transfer..."
                  rows={4}
                  className="w-full resize-y bg-transparent px-3 py-4 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

          </div>

          {/* SUBMIT */}
          <div className="mt-7 flex justify-end border-t border-slate-100 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Submit Transfer Request
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>

        </form>
      </div>

      {/* TRANSFER FLOW */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

        <div className="mb-7">
          <h2 className="text-lg font-bold text-slate-900">
            Transfer Flow
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            How an asset transfer request moves through AssetChain.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">

          {flowSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="flex items-center gap-3"
              >
                <div className="flex min-w-[125px] flex-col items-center rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-5 py-5 shadow-sm transition hover:border-blue-300 hover:shadow-md">

                  <div className="mb-3 rounded-xl bg-blue-100 p-3 text-blue-600">
                    <Icon size={23} />
                  </div>

                  <span className="text-xs font-extrabold text-blue-600">
                    {step.number}
                  </span>

                  <span className="mt-1 text-sm font-bold text-slate-800">
                    {step.title}
                  </span>
                </div>

                {index !== flowSteps.length - 1 && (
                  <ArrowRight
                    size={20}
                    className="hidden text-blue-500 sm:block"
                  />
                )}
              </div>
            );
          })}

        </div>
      </div>

    </div>
  );
}

export default TransferAsset;
