import { useEffect, useState } from "react";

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
    },
    {
      role: "manager",
      description:
        "Asset management and approval access",
    },
    {
      role: "user",
      description: "Read-only access",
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
      <div className="page">
        <p>Loading user information...</p>
      </div>
    );
  }

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Users & RBAC</h1>
          <p>
            Role-based access control for AssetChain
          </p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {currentUser && (
        <div className="card">
          <h2>Current User</h2>

          <div className="details-grid">
            <div>
              <strong>User ID</strong>
              <p>{currentUser.id}</p>
            </div>

            <div>
              <strong>Username</strong>
              <p>{currentUser.username}</p>
            </div>

            <div>
              <strong>Organization</strong>
              <p>{currentUser.organization}</p>
            </div>

            <div>
              <strong>Role</strong>
              <p>
                <span className="role-badge">
                  {currentUser.role.toUpperCase()}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <h2>Available Roles</h2>

        <div className="role-grid">
          {roles.map((item) => (
            <div
              className="role-card"
              key={item.role}
            >
              <h3>
                {item.role.toUpperCase()}
              </h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>RBAC Permission Matrix</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Operation</th>
                <th>Admin</th>
                <th>Manager</th>
                <th>User</th>
              </tr>
            </thead>

            <tbody>
              {permissions.map((permission) => (
                <tr key={permission.operation}>
                  <td>
                    <strong>
                      {permission.operation}
                    </strong>
                  </td>

                  <td>
                    {permission.admin ? "✓" : "—"}
                  </td>

                  <td>
                    {permission.manager ? "✓" : "—"}
                  </td>

                  <td>
                    {permission.user ? "✓" : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2>Authorization Flow</h2>

        <div className="audit-flow">
          <div className="audit-box">
            Login
          </div>

          <span>→</span>

          <div className="audit-box">
            JWT
          </div>

          <span>→</span>

          <div className="audit-box">
            Role
          </div>

          <span>→</span>

          <div className="audit-box">
            Middleware
          </div>

          <span>→</span>

          <div className="audit-box">
            Permission
          </div>
        </div>
      </div>

    </div>
  );
}

export default Users;