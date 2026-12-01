import { useEffect, useState } from "react";
import api from "../services/api";

function AWSStatus() {
  const [status, setStatus] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAWSData = async () => {
    try {
      setLoading(true);

      const [statusResponse, servicesResponse] =
        await Promise.all([
          api.get("/aws/status"),
          api.get("/aws/services"),
        ]);

      setStatus(statusResponse.data.aws);
      setServices(servicesResponse.data.services);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load AWS information"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAWSData();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <p>Loading AWS status...</p>
      </div>
    );
  }

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>AWS Status</h1>
          <p>
            AWS infrastructure and service status
          </p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {status && (
        <div className="card">

          <h2>AWS Environment</h2>

          <div className="details-grid">

            <div>
              <strong>Connection</strong>
              <p>
                <span className="status-badge">
                  {status.connected
                    ? "CONNECTED"
                    : "DEMO MODE"}
                </span>
              </p>
            </div>

            <div>
              <strong>Region</strong>
              <p>{status.region}</p>
            </div>

            <div>
              <strong>Environment</strong>
              <p>{status.environment}</p>
            </div>

          </div>

        </div>
      )}

      <div className="card">

        <h2>AWS Services</h2>

        {services.length === 0 ? (
          <p>No AWS services found.</p>
        ) : (
          <div className="aws-services">

            {services.map((service) => (
              <div
                className="service-card"
                key={service.name}
              >

                <div className="service-header">
                  <h3>{service.name}</h3>

                  <span className="status-badge">
                    {service.status}
                  </span>
                </div>

                <p>
                  {service.purpose}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>

      <div className="card">

        <h2>AssetChain AWS Architecture</h2>

        <div className="audit-flow">

          <div className="audit-box">
            React
          </div>

          <span>→</span>

          <div className="audit-box">
            ALB
          </div>

          <span>→</span>

          <div className="audit-box">
            EC2
          </div>

          <span>→</span>

          <div className="audit-box">
            Fabric
          </div>

        </div>

        <div className="audit-flow">

          <div className="audit-box">
            Documents
          </div>

          <span>→</span>

          <div className="audit-box">
            S3
          </div>

          <span>→</span>

          <div className="audit-box">
            SHA-256
          </div>

          <span>→</span>

          <div className="audit-box">
            Fabric
          </div>

        </div>

      </div>

    </div>
  );
}

export default AWSStatus;