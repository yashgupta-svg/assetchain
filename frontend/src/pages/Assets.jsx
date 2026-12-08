
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  ArrowRight,
  Boxes,
  Package,
  LoaderCircle,
  AlertCircle,
  X,
  CheckCircle2,
  CalendarDays,
  UserRound,
  Tag,
} from "lucide-react";
import api from "../services/api";

function Assets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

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
      setCreating(true);

      await api.post("/assets", form);

      setForm({
        id: "",
        type: "",
        owner: "",
      });

      setError("");
      await loadAssets();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create asset"
      );
    } finally {
      setCreating(false);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "ACTIVE" || status === "VALID") {
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    }

    return "bg-slate-100 text-slate-600 ring-slate-500/20";
  };

  return (
    <div className="space-y-7 p-4 sm:p-6 lg:p-8">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
              <Boxes size={23} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Asset Registry
            </h1>
          </div>

          <p className="text-sm text-slate-500">
            Manage blockchain-registered assets.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
          <Package size={17} />
          {assets.length} Assets
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <div className="flex items-center gap-2">
            <AlertCircle size={19} className="shrink-0" />
            {error}
          </div>

          <button
            type="button"
            onClick={() => setError("")}
            className="shrink-0 rounded-lg p-1 hover:bg-red-100"
            aria-label="Dismiss error"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* CREATE ASSET */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Plus size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Create Asset
              </h2>

              <p className="mt-0.5 text-sm text-slate-500">
                Register a new asset in the AssetChain network.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={createAsset} className="p-5 sm:p-7">

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {/* Asset ID */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Asset ID
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <Package size={18} className="ml-3 shrink-0 text-slate-400" />

                <input
                  type="text"
                  name="id"
                  value={form.id}
                  onChange={handleChange}
                  placeholder="A1004"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Asset Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Asset Type
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <Tag size={18} className="ml-3 shrink-0 text-slate-400" />

                <input
                  type="text"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  placeholder="Laptop"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Owner */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Owner
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <UserRound size={18} className="ml-3 shrink-0 text-slate-400" />

                <input
                  type="text"
                  name="owner"
                  value={form.owner}
                  onChange={handleChange}
                  placeholder="Company A"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

          </div>

          <div className="mt-6">
            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {creating ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Plus size={18} />
              )}

              {creating ? "Creating..." : "Create Asset"}
            </button>
          </div>

        </form>
      </div>

      {/* REGISTERED ASSETS */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
          <h2 className="text-lg font-bold text-slate-900">
            Registered Assets
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View and manage all blockchain assets.
          </p>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <LoaderCircle size={35} className="animate-spin text-blue-600" />

            <p className="mt-4 text-sm font-medium text-slate-500">
              Loading assets...
            </p>
          </div>
        ) : assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
            <div className="rounded-2xl bg-slate-100 p-5 text-slate-400">
              <Package size={36} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No assets found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Create your first blockchain asset above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] border-collapse text-left">

              <thead>
                <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">Asset ID</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Created At</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {assets.map((asset) => (
                  <tr
                    key={asset.id}
                    className="transition hover:bg-blue-50/40"
                  >

                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-900">
                        {asset.id}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {asset.type}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {asset.owner}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${getStatusStyle(asset.status)}`}
                      >
                        <CheckCircle2 size={13} />
                        {asset.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays size={15} />
                        {new Date(asset.createdAt).toLocaleString()}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <Link
                        to={`/assets/${asset.id}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-blue-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        View
                        <ArrowRight size={16} />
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
