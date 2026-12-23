
import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Files.css";

export default function Files({ projectId, projects = [], onProjectChange }) {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [deletingFileId, setDeletingFileId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchFiles() {
      if (!projectId) {
        setFiles([]);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await apiRequest(
          `/files?projectId=${encodeURIComponent(projectId)}`
        );

        setFiles(data.files || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchFiles();
  }, [projectId]);

  async function handleUpload() {
    if (!selectedFile || !projectId) return;

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("projectId", projectId);

    try {
      setLoading(true);
      setError("");

      const data = await apiRequest("/files/upload", {
        method: "POST",
        body: formData,
      });

      setFiles((current) => [data.file, ...current]);
      setSelectedFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(fileId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this file?"
    );

    if (!confirmed) return;

    try {
      setDeletingFileId(fileId);
      setError("");

      await apiRequest(`/files/${fileId}`, {
        method: "DELETE",
      });

      setFiles((current) =>
        current.filter((file) => file._id !== fileId)
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingFileId(null);
    }
  }

  return (
    <div className="files-page">
      <h2>Project Files</h2>

      <select
        value={projectId || ""}
        onChange={(e) => onProjectChange(e.target.value)}
      >
        <option value="">Choose a project</option>

        {projects.map((project) => (
          <option key={project._id} value={project._id}>
            {project.name}
          </option>
        ))}
      </select>

      {!projectId && <p>Please select a project from the dashboard.</p>}

      {projectId && (
        <>
          <div className="file-upload-section">
            <input
              type="file"
              onChange={(e) =>
                setSelectedFile(e.target.files[0] || null)
              }
            />

            <button
              type="button"
              onClick={handleUpload}
              disabled={!selectedFile || loading}
            >
              {loading ? "Please wait..." : "Upload File"}
            </button>
          </div>

          {error && <p>{error}</p>}
          {loading && <p>Loading files...</p>}

          <div className="files-list">
            {files.map((file) => (
              <div className="file-item" key={file._id}>
                <strong>{file.originalName}</strong>

                <p>{(file.size / 1024).toFixed(2)} KB</p>

                <p>
                  Uploaded by: {file.uploadedBy?.name || "Unknown"}
                </p>

                <button
                  type="button"
                  onClick={() => handleDelete(file._id)}
                  disabled={deletingFileId === file._id}
                >
                  {deletingFileId === file._id
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </div>
            ))}

            {!loading && files.length === 0 && (
              <p>No files uploaded yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
