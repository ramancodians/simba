import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";

export default function DataView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // TODO: Fetch upload data by ID using the id parameter
  // For now, using mock data
  const uploadData = {
    id: id,
    originalName: "sales_data_2024.csv",
    size: 2048576,
    mimetype: "text/csv",
    location: "https://s3.example.com/uploads/sales_data_2024.csv",
    uploadedAt: "2024-12-20T10:30:00Z",
    status: "active",
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <button
              onClick={() => navigate("/data")}
              className="btn btn-ghost btn-sm mb-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Data
            </button>
            <h1 className="text-3xl font-bold text-base-content">
              Upload Details
            </h1>
            <p className="text-base-content/70 mt-1">
              View details about the uploaded file
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline btn-sm">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download
            </button>
            <button className="btn btn-error btn-outline btn-sm">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Delete
            </button>
          </div>
        </div>

        {/* File Information Card */}
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <h2 className="card-title">File Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="text-sm font-semibold text-base-content/70">
                  File ID
                </label>
                <p className="text-base-content mt-1 font-mono">
                  {uploadData.id}
                </p>
              </div>
              <div>
                <label className="text-sm font-semibold text-base-content/70">
                  File Name
                </label>
                <p className="text-base-content mt-1">
                  {uploadData.originalName}
                </p>
              </div>
              <div>
                <label className="text-sm font-semibold text-base-content/70">
                  File Size
                </label>
                <p className="text-base-content mt-1">
                  {(uploadData.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <div>
                <label className="text-sm font-semibold text-base-content/70">
                  File Type
                </label>
                <p className="text-base-content mt-1">{uploadData.mimetype}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-base-content/70">
                  Upload Date
                </label>
                <p className="text-base-content mt-1">
                  {new Date(uploadData.uploadedAt).toLocaleString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-semibold text-base-content/70">
                  Status
                </label>
                <div className="mt-1">
                  <span className="badge badge-success">
                    {uploadData.status}
                  </span>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-base-content/70">
                  File Location
                </label>
                <p className="text-base-content mt-1 break-all">
                  <a
                    href={uploadData.location}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link link-primary"
                  >
                    {uploadData.location}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* File Preview Card */}
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <h2 className="card-title">File Preview</h2>
            <div className="bg-base-200 rounded-lg p-8 flex items-center justify-center min-h-[300px]">
              <div className="text-center">
                <div className="text-6xl mb-4">📄</div>
                <p className="text-base-content/60">
                  File preview not available
                </p>
                <p className="text-sm text-base-content/50 mt-2">
                  Download the file to view its contents
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Log Card */}
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <h2 className="card-title">Activity Log</h2>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Action</th>
                    <th>User</th>
                    <th>Date</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="badge badge-success badge-sm">
                        Upload
                      </span>
                    </td>
                    <td>Admin User</td>
                    <td>{new Date(uploadData.uploadedAt).toLocaleString()}</td>
                    <td>File uploaded successfully</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="badge badge-info badge-sm">Process</span>
                    </td>
                    <td>System</td>
                    <td>{new Date(uploadData.uploadedAt).toLocaleString()}</td>
                    <td>File validated and processed</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
