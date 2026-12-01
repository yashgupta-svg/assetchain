import { useEffect, useState } from "react";
import api from "../services/api";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const [file, setFile] = useState(null);

  const loadDocuments = async () => {
    try {
      setLoading(true);

      const response = await api.get("/documents");

      setDocuments(response.data.documents);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load documents"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const uploadDocument = async (e) => {
    e.preventDefault();

    setError("");

    if (!file) {
      setError("Please select a document file.");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();

      formData.append("file", file);

      await api.post(
        "/aws/s3-upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setFile(null);

      const fileInput =
        document.querySelector(
          'input[type="file"]'
        );

      if (fileInput) {
        fileInput.value = "";
      }

      await loadDocuments();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to upload document"
      );
    } finally {
      setUploading(false);
    }
  };

  const downloadDocument = async (id, fileName) => {
    try {
      setError("");

      const response = await api.get(
        `/documents/${id}/download`,
        {
          responseType: "blob",
        }
      );

      const blob = new Blob(
        [response.data],
        {
          type:
            response.headers["content-type"] ||
            "application/octet-stream",
        }
      );

      const url =
        window.URL.createObjectURL(blob);

      const link =
        document.createElement("a");

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      setError(
        "Failed to download document"
      );
    }
  };

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Documents</h1>

          <p>
            Manage documents stored in AWS S3
          </p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="card">

        <h2>Upload Document</h2>

        <form onSubmit={uploadDocument}>

          <div className="form-group">

            <label>
              Select Document
            </label>

            <input
              type="file"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
              required
            />

          </div>

          <button
            type="submit"
            className="primary-btn"
            disabled={uploading}
          >
            {uploading
              ? "Uploading..."
              : "Upload to AWS S3"}
          </button>

        </form>

      </div>

      <div className="card">

        <h2>Document Registry</h2>

        {loading ? (
          <p>
            Loading documents...
          </p>
        ) : documents.length === 0 ? (
          <p>
            No documents found.
          </p>
        ) : (

          <div className="table-container">

            <table>

              <thead>
                <tr>

                  <th>
                    Document ID
                  </th>

                  <th>
                    File Name
                  </th>

                  <th>
                    S3 Bucket
                  </th>

                  <th>
                    Uploaded At
                  </th>

                  <th>
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {documents.map(
                  (document) => (

                    <tr
                      key={document.id}
                    >

                      <td>
                        {document.id}
                      </td>

                      <td>
                        {document.file_name}
                      </td>

                      <td>
                        {document.s3_bucket}
                      </td>

                      <td>
                        {new Date(
                          document.uploaded_at
                        ).toLocaleString()}
                      </td>

                      <td>

                        <button
                          className="view-btn"
                          onClick={() =>
                            downloadDocument(
                              document.id,
                              document.file_name
                            )
                          }
                        >
                          Download
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

      <div className="card">

        <h2>
          AWS Document Flow
        </h2>

        <div className="audit-flow">

          <div className="audit-box">
            React
          </div>

          <span>→</span>

          <div className="audit-box">
            Node.js
          </div>

          <span>→</span>

          <div className="audit-box">
            AWS S3
          </div>

          <span>→</span>

          <div className="audit-box">
            PostgreSQL
          </div>

          <span>→</span>

          <div className="audit-box">
            Download
          </div>

        </div>

      </div>

    </div>
  );
}

export default Documents;