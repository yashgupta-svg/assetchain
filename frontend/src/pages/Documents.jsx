import { useEffect, useState } from "react";
import {
  CloudUpload,
  Download,
  FileText,
  FolderOpen,
  HardDrive,
  Database,
  Server,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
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
        document.querySelector('input[type="file"]');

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

      const blob = new Blob([response.data], {
        type:
          response.headers["content-type"] ||
          "application/octet-stream",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      setError("Failed to download document");
    }
  };

  return (
    <div className="page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <FolderOpen
                size={24}
                className="text-blue-600"
              />
            </div>

            <div>
              <h1>Documents</h1>

              <p>
                Manage documents securely stored in AWS S3
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
          <CheckCircle2 size={17} />
          AWS S3 Connected
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card flex items-center gap-4">
          <div className="rounded-xl bg-blue-100 p-3">
            <FileText
              size={24}
              className="text-blue-600"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Total Documents
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              {documents.length}
            </h2>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="rounded-xl bg-purple-100 p-3">
            <CloudUpload
              size={24}
              className="text-purple-600"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Storage
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              AWS S3
            </h2>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="rounded-xl bg-green-100 p-3">
            <HardDrive
              size={24}
              className="text-green-600"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Storage Status
            </p>

            <h2 className="mt-1 text-lg font-bold text-green-600">
              Active
            </h2>
          </div>
        </div>
      </div>

      {/* UPLOAD */}
      <div className="card mt-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3">
            <CloudUpload
              size={22}
              className="text-blue-600"
            />
          </div>

          <div>
            <h2 className="mb-0">
              Upload Document
            </h2>

            <p className="text-sm text-gray-500">
              Upload a document directly to AWS S3
            </p>
          </div>
        </div>

        <form onSubmit={uploadDocument}>
          <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center transition hover:border-blue-400 hover:bg-blue-50">
            <FileText
              size={38}
              className="mx-auto mb-3 text-gray-400"
            />

            <label className="cursor-pointer">
              <span className="text-sm font-medium text-blue-600 hover:text-blue-700">
                Choose a document
              </span>

              <input
                type="file"
                className="hidden"
                onChange={(e) =>
                  setFile(e.target.files[0])
                }
              />
            </label>

            {file ? (
              <p className="mt-3 text-sm font-medium text-gray-700">
                Selected: {file.name}
              </p>
            ) : (
              <p className="mt-2 text-xs text-gray-500">
                Select a file to upload
              </p>
            )}
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className="primary-btn flex items-center gap-2"
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                  Uploading...
                </>
              ) : (
                <>
                  <CloudUpload size={18} />
                  Upload to AWS S3
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* DOCUMENT REGISTRY */}
      <div className="card mt-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2>Document Registry</h2>

            <p className="text-sm text-gray-500">
              Documents available in the AssetChain system
            </p>
          </div>

          <div className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-600">
            {documents.length} Documents
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-10 text-gray-500">
            <Loader2
              size={22}
              className="animate-spin"
            />
            Loading documents...
          </div>
        ) : documents.length === 0 ? (
          <div className="py-12 text-center">
            <FileText
              size={42}
              className="mx-auto mb-3 text-gray-300"
            />

            <p className="font-medium text-gray-600">
              No documents found
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Upload your first document above.
            </p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Document ID</th>
                  <th>File Name</th>
                  <th>S3 Bucket</th>
                  <th>Uploaded At</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {documents.map((document) => (
                  <tr key={document.id}>
                    <td>
                      <span className="font-medium">
                        #{document.id}
                      </span>
                    </td>

                    <td>
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-2">
                          <FileText
                            size={18}
                            className="text-blue-600"
                          />
                        </div>

                        <span className="font-medium">
                          {document.file_name}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span className="rounded-md bg-purple-50 px-2 py-1 text-xs font-medium text-purple-700">
                        {document.s3_bucket}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        document.uploaded_at
                      ).toLocaleString()}
                    </td>

                    <td>
                      <button
                        className="view-btn flex items-center gap-2"
                        onClick={() =>
                          downloadDocument(
                            document.id,
                            document.file_name
                          )
                        }
                      >
                        <Download size={16} />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* AWS FLOW */}
      <div className="card mt-5">
        <div className="mb-6">
          <h2>AWS Document Flow</h2>

          <p className="text-sm text-gray-500">
            Document lifecycle across the AssetChain architecture
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          <div className="audit-box flex flex-col items-center gap-2">
            <FileText size={22} />
            <span>React</span>
          </div>

          <div className="hidden items-center justify-center md:flex">
            →
          </div>

          <div className="audit-box flex flex-col items-center gap-2">
            <Server size={22} />
            <span>Node.js</span>
          </div>

          <div className="hidden items-center justify-center md:flex">
            →
          </div>

          <div className="audit-box flex flex-col items-center gap-2">
            <CloudUpload size={22} />
            <span>AWS S3</span>
          </div>

          <div className="hidden items-center justify-center md:flex">
            →
          </div>

          <div className="audit-box flex flex-col items-center gap-2">
            <Database size={22} />
            <span>PostgreSQL</span>
          </div>

          <div className="hidden items-center justify-center md:flex">
            →
          </div>

          <div className="audit-box flex flex-col items-center gap-2">
            <Download size={22} />
            <span>Download</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Documents;