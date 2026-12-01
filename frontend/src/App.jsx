import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Assets from "./pages/Assets";
import AssetDetails from "./pages/AssetDetails";
import TransferAsset from "./pages/TransferAsset";
import Approvals from "./pages/Approvals";
import Documents from "./pages/Documents";
import Users from "./pages/Users";
import Blockchain from "./pages/Blockchain";
import AWSStatus from "./pages/AWSStatus";
import AuditLogs from "./pages/AuditLogs";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function Layout({ children }) {
  return (
    <div className="app">
      <aside className="sidebar">

        <div className="logo">
          🔗 AssetChain
        </div>

        <Link className="nav-link" to="/dashboard">
          Dashboard
        </Link>

        <Link className="nav-link" to="/assets">
          Assets
        </Link>

        <Link className="nav-link" to="/transfers">
          Transfers
        </Link>

        <Link className="nav-link" to="/approvals">
          Approvals
        </Link>

        <Link className="nav-link" to="/documents">
          Documents
        </Link>

        <Link className="nav-link" to="/users">
          Users & RBAC
        </Link>

        <Link className="nav-link" to="/blockchain">
          Blockchain
        </Link>

        <Link className="nav-link" to="/aws">
          AWS Status
        </Link>

        <Link className="nav-link" to="/audit">
          Audit Logs
        </Link>

      </aside>

      <main className="main">

        <header className="topbar">
          <span>Blockchain Asset Management</span>
<button
  className="logout-btn"
  onClick={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }}
>
  Logout
</button>
        </header>

        {children}

      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected Application */}
        <Route element={<ProtectedRoute />}>

          <Route
            path="/"
            element={<Navigate to="/dashboard" />}
          />

          <Route
            path="/dashboard"
            element={
              <Layout>
                <Dashboard />
              </Layout>
            }
          />

          <Route
            path="/assets"
            element={
              <Layout>
                <Assets />
              </Layout>
            }
          />

          <Route
            path="/assets/:id"
            element={
              <Layout>
                <AssetDetails />
              </Layout>
            }
          />

          <Route
            path="/assets/:id/transfer"
            element={
              <Layout>
                <TransferAsset />
              </Layout>
            }
          />

          <Route
            path="/approvals"
            element={
              <Layout>
                <Approvals />
              </Layout>
            }
          />

          <Route
            path="/transfers"
            element={
              <Layout>
                <TransferAsset />
              </Layout>
            }
          />

          <Route
            path="/documents"
            element={
              <Layout>
                <Documents />
              </Layout>
            }
          />

          <Route
            path="/users"
            element={
              <Layout>
                <Users />
              </Layout>
            }
          />

          <Route
            path="/blockchain"
            element={
              <Layout>
                <Blockchain />
              </Layout>
            }
          />

          <Route
            path="/aws"
            element={
              <Layout>
                <AWSStatus />
              </Layout>
            }
          />

          <Route
            path="/audit"
            element={
              <Layout>
                <AuditLogs />
              </Layout>
            }
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;