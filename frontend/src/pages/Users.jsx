
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  CheckCircle2,
  XCircle,
  UsersRound,
  KeyRound,
  Workflow,
  ArrowRight,
  AlertCircle,
  LoaderCircle,
  Fingerprint,
  Building2,
  Shield,
} from "lucide-react";

function Users() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (!user) {
        throw new Error("User information not found");
      }

      setCurrentUser(user);
      setError("");
    } catch (error) {
      setError(
        error.message ||
          "Failed to load user information"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const roles = [
    {
      role: "admin",
      description: "Full system access",
      icon: <ShieldCheck size={23} />,
      permissions: "All permissions",
      color: "purple",
    },
    {
      role: "manager",
      description: "Asset management and approval access",
      icon: <UsersRound size={23} />,
      permissions: "Management access",
      color: "blue",
    },
    {
      role: "user",
      description: "Read-only access",
      icon: <UserRound size={23} />,
      permissions: "Limited access",
      color: "slate",
    },
  ];

  const permissions = [
    {
      operation: "Create Asset",
      admin: true,
      manager: true,
      user: false,
    },
    {
      operation: "Read Asset",
      admin: true,
      manager: true,
      user: true,
    },
    {
      operation: "Update Asset",
      admin: true,
      manager: true,
      user: false,
    },
    {
      operation: "Delete Asset",
      admin: true,
      manager: false,
      user: false,
    },
    {
      operation: "Transfer Asset",
      admin: true,
      manager: true,
      user: false,
    },
    {
      operation: "Approve Transfer",
      admin: true,
      manager: true,
      user: false,
    },
    {
      operation: "Upload Document",
      admin: true,
      manager: true,
      user: false,
    },
    {
      operation: "Read Documents",
      admin: true,
      manager: true,
      user: false,
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
        <p className="text-sm font-medium text-slate-500">
          Loading user information...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 p-4 md:p-8">

      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
            <ShieldCheck size={17} />
            Security & Access Management
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Users & RBAC
          </h1>

          <p className="mt-1 text-sm text-slate-500 md:text-base">
            Role-based access control for AssetChain
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700">
          <LockKeyhole size={17} />
          RBAC Protected
        </div>
      </div>

      {/* ERROR */}

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* CURRENT USER */}

      {currentUser && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-1.5 bg-gradient-to-r from-blue-600 to-violet-600" />

          <div className="p-5 md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md shadow-blue-600/20">
                <UserRound size={24} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Current User
                </h2>
                <p className="text-sm text-slate-500">
                  Currently authenticated account
                </p>
              </div>
            </div>

            <div className="mb-6 border-t border-slate-100" />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <InfoItem
                icon={<Fingerprint size={17} />}
                label="User ID"
                value={currentUser.id}
              />

              <InfoItem
                icon={<UserRound size={17} />}
                label="Username"
                value={currentUser.username}
              />

              <InfoItem
                icon={<Building2 size={17} />}
                label="Organization"
                value={currentUser.organization}
              />

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Shield size={15} />
                  Role
                </p>

                <RoleBadge role={currentUser.role} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* AVAILABLE ROLES */}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
        <div className="mb-6">
          <h2 className="text-lg font-extrabold text-slate-900">
            Available Roles
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Roles define what actions a user can perform.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {roles.map((item) => (
            <div
              key={item.role}
              className="rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    item.color === "purple"
                      ? "bg-purple-50 text-purple-600"
                      : item.color === "blue"
                      ? "bg-blue-50 text-blue-600"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {item.icon}
                </div>

                <RoleBadge role={item.role} />
              </div>

              <h3 className="mb-1 font-extrabold text-slate-900">
                {item.role.toUpperCase()}
              </h3>

              <p className="text-sm leading-6 text-slate-500">
                {item.description}
              </p>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold text-slate-400">
                  {item.permissions}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PERMISSION MATRIX */}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              RBAC Permission Matrix
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Access permissions by role
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">
            <KeyRound size={15} />
            8 Permissions
          </div>
        </div>

        {/* PERMISSION LEGEND */}

        <div className="mb-4 flex flex-wrap gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <CheckCircle2 size={16} className="text-green-600" />
            Allowed
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <XCircle size={16} className="text-red-500" />
            Restricted
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[650px] border-collapse text-left">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Operation
                </th>

                <th className="px-4 py-4 text-center">
                  <RoleBadge role="admin" />
                </th>

                <th className="px-4 py-4 text-center">
                  <RoleBadge role="manager" />
                </th>

                <th className="px-4 py-4 text-center">
                  <RoleBadge role="user" />
                </th>
              </tr>
            </thead>

            <tbody>
              {permissions.map((permission) => (
                <tr
                  key={permission.operation}
                  className="border-t border-slate-100 transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                    {permission.operation}
                  </td>

                  <PermissionCell allowed={permission.admin} />
                  <PermissionCell allowed={permission.manager} />
                  <PermissionCell allowed={permission.user} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-slate-400">
          Scroll horizontally to view the complete permission matrix on smaller screens.
        </p>
      </section>

      {/* AUTHORIZATION FLOW */}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
        <div className="mb-6">
          <div className="mb-2 flex items-center gap-2 text-blue-600">
            <Workflow size={19} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Access Control Process
            </span>
          </div>

          <h2 className="text-lg font-extrabold text-slate-900">
            Authorization Flow
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            How AssetChain validates access permissions
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            "Login",
            "JWT",
            "Role",
            "Middleware",
            "Permission",
          ].map((step, index, array) => (
            <div
              key={step}
              className="flex items-center gap-2"
            >
              <div className="flex min-w-[110px] items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700">
                {index === 0 && <UserRound size={16} />}
                {index === 1 && <KeyRound size={16} />}
                {index === 2 && <Shield size={16} />}
                {index === 3 && <LockKeyhole size={16} />}
                {index === 4 && <CheckCircle2 size={16} />}
                {step}
              </div>

              {index !== array.length - 1 && (
                <ArrowRight
                  size={18}
                  className="text-blue-400"
                />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* INFO ITEM */

function InfoItem({ icon, label, value }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
        {icon}
        {label}
      </p>

      <p className="break-words text-sm font-bold text-slate-900">
        {value || "—"}
      </p>
    </div>
  );
}

/* ROLE BADGE */

function RoleBadge({ role }) {
  const styles = {
    admin: "bg-purple-100 text-purple-700",
    manager: "bg-blue-100 text-blue-700",
    user: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex w-fit items-center rounded-lg px-3 py-1.5 text-xs font-extrabold ${
        styles[role] || styles.user
      }`}
    >
      {role?.toUpperCase() || "USER"}
    </span>
  );
}

/* PERMISSION CELL */

function PermissionCell({ allowed }) {
  return (
    <td className="px-4 py-4 text-center">
      {allowed ? (
        <CheckCircle2
          size={20}
          className="mx-auto text-green-600"
        />
      ) : (
        <XCircle
          size={20}
          className="mx-auto text-red-400"
        />
      )}
    </td>
  );
}

export default Users;
