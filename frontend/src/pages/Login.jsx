
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Link2,
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Eye,
  EyeOff,
  LoaderCircle,
  ArrowRight,
} from "lucide-react";
import api from "../services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        username,
        password,
      });

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      navigate("/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 px-4 py-8">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

      {/* Login Card */}
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

        {/* Left Branding Section */}
        <div className="relative hidden flex-col justify-center overflow-hidden bg-gradient-to-br from-slate-950 to-blue-900 p-12 text-white md:flex">

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative z-10">

            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/30">
              <Link2 size={36} />
            </div>

            <h1 className="mb-3 text-4xl font-extrabold tracking-tight">
              AssetChain
            </h1>

            <p className="mb-6 text-lg font-medium text-blue-200">
              Blockchain Asset Management
            </p>

            <p className="mb-10 max-w-sm leading-7 text-slate-300">
              Securely manage digital assets, ownership
              transfers, approvals and documents using
              blockchain technology.
            </p>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-500/15 p-3">
                  <ShieldCheck className="text-blue-300" size={22} />
                </div>
                <span className="text-sm text-slate-200">
                  Secure blockchain-based asset management
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-500/15 p-3">
                  <LockKeyhole className="text-blue-300" size={22} />
                </div>
                <span className="text-sm text-slate-200">
                  Role-based access control
                </span>
              </div>

            </div>
          </div>

          <div className="absolute bottom-8 left-12 text-xs text-blue-200/60">
            Secure • Transparent • Decentralized
          </div>
        </div>

        {/* Right Login Section */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">

          {/* Mobile Logo */}
          <div className="mb-8 flex items-center gap-3 md:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white">
              <Link2 size={27} />
            </div>

            <span className="text-2xl font-extrabold text-slate-900">
              AssetChain
            </span>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Welcome Back
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your credentials to access your
              AssetChain dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Username */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Username
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <UserRound className="ml-4 shrink-0 text-slate-400" size={20} />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  required
                  autoComplete="username"
                  className="w-full bg-transparent px-3 py-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                <LockKeyhole className="ml-4 shrink-0 text-slate-400" size={20} />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  autoComplete="current-password"
                  className="w-full bg-transparent px-3 py-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="mr-4 text-slate-400 transition hover:text-blue-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={19} />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={19} />
                </>
              )}
            </button>

          </form>

          {/* Demo Accounts */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">

            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">
                Demo Accounts
              </h3>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                Demo
              </span>
            </div>

            <div className="space-y-3 text-sm">

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Admin</span>
                <span className="font-semibold text-slate-800">
                  admin / admin123
                </span>
              </div>

              <div className="h-px bg-slate-200" />

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Manager</span>
                <span className="font-semibold text-slate-800">
                  manager1 / manager123
                </span>
              </div>

              <div className="h-px bg-slate-200" />

              <div className="flex items-center justify-between">
                <span className="text-slate-500">User</span>
                <span className="font-semibold text-slate-800">
                  user1 / user123
                </span>
              </div>

            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            <ShieldCheck className="mr-1 inline-block" size={14} />
            Secure AssetChain Access
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
