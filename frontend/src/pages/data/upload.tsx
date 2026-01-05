import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { useUploadSingle, useUploadMultiple } from "../../hooks";
import { UploadedFile } from "../../hooks/apis/uploadApi";

export default function DataUpload() {
  const navigate = useNavigate();
  const [singleFile, setSingleFile] = useState<File | null>(null);
  const [multipleFiles, setMultipleFiles] = useState<File[]>([]);
  const [uploadedSingle, setUploadedSingle] = useState<UploadedFile | null>(
    null
  );
  const [uploadedMultiple, setUploadedMultiple] = useState<UploadedFile[]>([]);
  const [error, setError] = useState<string | null>(null);

  const uploadSingleMutation = useUploadSingle();
  const uploadMultipleMutation = useUploadMultiple();

  const loading =
    uploadSingleMutation.isPending || uploadMultipleMutation.isPending;

  const handleSingleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSingleFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleMultipleFilesChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files) {
      setMultipleFiles(Array.from(e.target.files));
      setError(null);
    }
  };

  const handleSingleUpload = () => {
    if (!singleFile) {
      setError("Please select a file first");
      return;
    }

    setError(null);

    uploadSingleMutation.mutate(singleFile, {
      onSuccess: (response) => {
        if (response.file) {
          setUploadedSingle(response.file);
          setSingleFile(null);
          // Reset file input
          const fileInput = document.getElementById(
            "single-file"
          ) as HTMLInputElement;
          if (fileInput) fileInput.value = "";
        }
      },
      onError: (err: unknown) => {
        const error = err as { message?: string };
        setError(error.message || "Upload failed");
      },
    });
  };

  const handleMultipleUpload = () => {
    if (multipleFiles.length === 0) {
      setError("Please select files first");
      return;
    }

    setError(null);

    uploadMultipleMutation.mutate(multipleFiles, {
      onSuccess: (response) => {
        if (response.files) {
          setUploadedMultiple(response.files);
          setMultipleFiles([]);
          // Reset file input
          const fileInput = document.getElementById(
            "multiple-files"
          ) as HTMLInputElement;
          if (fileInput) fileInput.value = "";
        }
      },
      onError: (err: unknown) => {
        const error = err as { message?: string };
        setError(error.message || "Upload failed");
      },
    });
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
              Upload Data
            </h1>
            <p className="text-base-content/70 mt-1">
              Upload your files to the system
            </p>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current shrink-0 h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Single File Upload */}
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <h2 className="card-title text-xl">Single File Upload</h2>
            <div className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Choose a file</span>
                </label>
                <input
                  id="single-file"
                  type="file"
                  onChange={handleSingleFileChange}
                  className="file-input file-input-bordered w-full"
                  disabled={loading}
                />
                {singleFile && (
                  <label className="label">
                    <span className="label-text-alt">
                      Selected: {singleFile.name} (
                      {(singleFile.size / 1024).toFixed(2)} KB)
                    </span>
                  </label>
                )}
              </div>
              <button
                onClick={handleSingleUpload}
                disabled={!singleFile || loading}
                className="btn btn-primary"
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Uploading...
                  </>
                ) : (
                  "Upload File"
                )}
              </button>
            </div>

            {uploadedSingle && (
              <div className="mt-6 alert alert-success">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="w-full">
                  <h3 className="font-bold">Upload Successful!</h3>
                  <div className="text-sm space-y-1 mt-2">
                    <p>
                      <strong>File:</strong> {uploadedSingle.originalName}
                    </p>
                    <p>
                      <strong>Size:</strong>{" "}
                      {(uploadedSingle.size / 1024).toFixed(2)} KB
                    </p>
                    <p>
                      <strong>Type:</strong> {uploadedSingle.mimetype}
                    </p>
                    <p>
                      <strong>URL:</strong>{" "}
                      <a
                        href={uploadedSingle.location}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link link-primary break-all"
                      >
                        {uploadedSingle.location}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Multiple Files Upload */}
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body">
            <h2 className="card-title text-xl">Multiple Files Upload</h2>
            <div className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Choose multiple files</span>
                </label>
                <input
                  id="multiple-files"
                  type="file"
                  multiple
                  onChange={handleMultipleFilesChange}
                  className="file-input file-input-bordered w-full"
                  disabled={loading}
                />
                {multipleFiles.length > 0 && (
                  <label className="label">
                    <span className="label-text-alt">
                      Selected {multipleFiles.length} file(s)
                    </span>
                  </label>
                )}
                {multipleFiles.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm">
                    {multipleFiles.map((file, index) => (
                      <li key={index} className="text-base-content/70">
                        • {file.name} ({(file.size / 1024).toFixed(2)} KB)
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <button
                onClick={handleMultipleUpload}
                disabled={multipleFiles.length === 0 || loading}
                className="btn btn-primary"
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Uploading...
                  </>
                ) : (
                  "Upload Files"
                )}
              </button>
            </div>

            {uploadedMultiple.length > 0 && (
              <div className="mt-6 alert alert-success">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="w-full">
                  <h3 className="font-bold">Upload Successful!</h3>
                  <div className="space-y-4 mt-3">
                    {uploadedMultiple.map((file, index) => (
                      <div
                        key={index}
                        className="border-t border-success/20 pt-3 first:border-0 first:pt-0"
                      >
                        <div className="text-sm space-y-1">
                          <p>
                            <strong>File:</strong> {file.originalName}
                          </p>
                          <p>
                            <strong>Size:</strong>{" "}
                            {(file.size / 1024).toFixed(2)} KB
                          </p>
                          <p>
                            <strong>Type:</strong> {file.mimetype}
                          </p>
                          <p>
                            <strong>URL:</strong>{" "}
                            <a
                              href={file.location}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link link-primary break-all"
                            >
                              {file.location}
                            </a>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
