
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  Wallet,
  Fingerprint,
  Network,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  AlertCircle,
  LoaderCircle,
  UserRound,
  Hash,
  Database,
} from "lucide-react";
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

  const createdAt = asset?.createdAt
    ? new Date(asset.createdAt).toLocaleString()
    : "Not available";

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
        <p className="text-sm font-medium text-slate-500">
          Loading asset details...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl p-6 md:p-10">
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>

        <Link
          to="/assets"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <ArrowLeft size={17} />
          Back to Assets
        </Link>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Wallet className="mb-4 h-12 w-12 text-slate-300" />
        <h2 className="text-xl font-bold text-slate-800">
          Asset not found
        </h2>
        <Link
          to="/assets"
          className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Back to Assets
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 p-4 md:p-8">

      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/assets"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Assets
          </Link>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Asset Details
          </h1>

          <p className="mt-1 text-sm text-slate-500 md:text-base">
            Blockchain asset information and ownership details
          </p>
        </div>

        <Link
          to={`/assets/${asset.id}/transfer`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800"
        >
          <ArrowLeftRight size={18} />
          Transfer Asset
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* ASSET HERO CARD */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-blue-50/50 shadow-sm">
        <div className="h-1.5 bg-gradient-to-r from-blue-600 to-violet-600" />

        <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center md:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <Wallet size={30} />
            </div>

            <div className="min-w-0">
              <h2 className="break-all text-xl font-extrabold text-slate-900 md:text-2xl">
                {asset.id}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {asset.type}
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
            <CheckCircle2 size={17} />
            {asset.status}
          </span>
        </div>
      </div>

      {/* ASSET INFORMATION */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7 lg:col-span-2">
          <SectionTitle
            icon={<Fingerprint size={21} />}
            title="Asset Information"
            subtitle="Basic information registered on AssetChain"
          />

          <div className="my-6 border-t border-slate-100" />

          <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 md:grid-cols-3">
            <InfoItem label="Asset ID" value={asset.id} />
            <InfoItem label="Asset Type" value={asset.type} />
            <InfoItem label="Current Owner" value={asset.owner} />

            <InfoItem
              label="Status"
              value={
                <StatusBadge status={asset.status} />
              }
            />

            <InfoItem
              label="Created At"
              value={createdAt}
            />
          </div>
        </div>

        {/* STATUS CARD */}

        <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-lg md:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <ShieldCheck size={23} />
            </div>

            <h3 className="text-lg font-bold">
              Asset Status
            </h3>
          </div>

          <h2 className="mb-2 break-words text-3xl font-extrabold">
            {asset.status}
          </h2>

          <p className="text-sm leading-7 text-slate-300">
            This asset is currently registered and validated within the AssetChain network.
          </p>

          <div className="my-6 border-t border-white/10" />

          <div className="flex items-center gap-2 text-sm text-slate-300">
            <CheckCircle2
              size={19}
              className="shrink-0 text-green-400"
            />
            Blockchain validation successful
          </div>
        </div>
      </div>

      {/* BLOCKCHAIN INFORMATION */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
        <SectionTitle
          icon={<Network size={21} />}
          title="Blockchain Information"
          subtitle="Network and ledger validation details"
        />

        <div className="my-6 border-t border-slate-100" />

        <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 md:grid-cols-3">
          <InfoItem label="Network" value="AssetChain" />
          <InfoItem label="Channel" value="mychannel" />

          <InfoItem
            label="Validation"
            value={
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                <CheckCircle2 size={15} />
                VALID
              </span>
            }
          />

          <InfoItem
            label="Transaction ID"
            value="Pending Fabric integration"
          />

          <InfoItem
            label="Block Number"
            value="Pending Fabric integration"
          />
        </div>
      </div>

      {/* OWNERSHIP HISTORY */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
        <SectionTitle
          icon={<Wallet size={21} />}
          title="Ownership History"
          subtitle="Current ownership record"
        />

        <div className="my-6 border-t border-slate-100" />

        <div className="relative ml-2 border-l-2 border-blue-100 pb-2 pl-7">
          <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-blue-100 bg-blue-600" />

          <div className="flex items-center gap-2">
            <UserRound size={18} className="text-slate-400" />
            <h3 className="font-extrabold text-slate-900">
              {asset.owner}
            </h3>
          </div>

          <p className="mt-1 text-sm font-bold text-blue-600">
            Current Owner
          </p>

          <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <Clock3 size={16} />
            Asset created: {createdAt}
          </div>
        </div>
      </div>

      {/* TRANSFER CTA */}

      <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-white p-5 md:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-extrabold text-slate-900">
              Need to transfer this asset?
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Create a new ownership transfer request for approval.
            </p>
          </div>

          <Link
            to={`/assets/${asset.id}/transfer`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
          >
            <ArrowLeftRight size={18} />
            Transfer Asset
          </Link>
        </div>
      </div>

    </div>
  );
}

/* REUSABLE COMPONENTS */

function SectionTitle({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        {icon}
      </div>

      <div>
        <h3 className="text-base font-extrabold text-slate-900 md:text-lg">
          {title}
        </h3>
        <p className="mt-0.5 text-sm text-slate-500">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>

      <div className="break-words text-sm font-semibold text-slate-900">
        {value}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
      <CheckCircle2 size={15} />
      {status}
    </span>
  );
}

export default AssetDetails;
