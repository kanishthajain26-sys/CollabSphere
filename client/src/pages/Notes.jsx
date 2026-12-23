
import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Notes.css";

export default function Notes({
  projectId,
  projects = [],
  onProjectChange,
}) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load project notes
  useEffect(() => {
    let cancelled = false;

    async function loadNotes() {
      if (!projectId) {
        setNotes([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const data = await apiRequest(
          `/notes?projectId=${encodeURIComponent(projectId)}`
        );

        if (!cancelled) {
          setNotes(data.notes || []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    setNotes([]);
    setTitle("");
    setContent("");
    setEditingId(null);
    setSuccess("");

    loadNotes();

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  // Reset note form
  function resetForm() {
    setTitle("");
    setContent("");
    setEditingId(null);
    setError("");
    setSuccess("");
  }

  // Edit existing note
  function startEditing(note) {
    setEditingId(note._id);
    setTitle(note.title || "");
    setContent(note.content || "");
    setError("");
    setSuccess("");
  }

  // Create or update note
  async function handleSubmit(event) {
    event.preventDefault();

    if (!projectId) {
      setError("Please select a project first.");
      return;
    }

    if (!title.trim()) {
      setError("Please enter a note title.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const editing = Boolean(editingId);

      const data = await apiRequest(
        editing ? `/notes/${editingId}` : "/notes",
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify({
            title: title.trim(),
            content: content.trim(),
            projectId,
          }),
        }
      );

      if (editing) {
        setNotes((previous) =>
          previous.map((note) =>
            note._id === editingId ? data.note : note
          )
        );

        setSuccess("Note updated successfully.");
      } else {
        setNotes((previous) => [data.note, ...previous]);

        setSuccess("Note created successfully.");
      }

      setTitle("");
      setContent("");
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Delete note
  async function deleteNote(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await apiRequest(`/notes/${id}`, {
        method: "DELETE",
      });

      setNotes((previous) =>
        previous.filter((note) => note._id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setSuccess("Note deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="notes-page">
      <div className="notes-heading">
        <div>
          <h1>Project Notes</h1>
          <p>
            Save and manage your important project information.
          </p>
        </div>

        <span className="notes-count">
          {notes.length} notes
        </span>
      </div>

      <div className="notes-project-selector">
        <label htmlFor="notes-project">Select Project</label>

        <select
          id="notes-project"
          value={projectId || ""}
          onChange={(event) =>
            onProjectChange(event.target.value)
          }
        >
          <option value="">Choose a project</option>

          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="notes-error">
          {error}
        </div>
      )}

      {success && (
        <div className="notes-success">
          {success}
        </div>
      )}

      {!projectId ? (
        <div className="notes-empty">
          <h3>Select a project</h3>
          <p>
            Please select a project to manage its notes.
          </p>
        </div>
      ) : (
        <>
          <form className="note-form" onSubmit={handleSubmit}>
            <h2>
              {editingId ? "Edit Note" : "Create a Note"}
            </h2>

            <label htmlFor="note-title">Title</label>

            <input
              id="note-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter note title"
              required
            />

            <label htmlFor="note-content">Content</label>

            <textarea
              id="note-content"
              value={content}
              onChange={(event) =>
                setContent(event.target.value)
              }
              placeholder="Write your notes here..."
              rows={7}
            />

            <div className="note-form-actions">
              <button type="submit" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Note"
                    : "Save Note"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="notes-list">
            <h2>Your Notes</h2>

            {loading ? (
              <p>Loading notes...</p>
            ) : notes.length === 0 ? (
              <div className="notes-empty">
                <h3>No notes yet</h3>
                <p>Create your first project note.</p>
              </div>
            ) : (
              notes.map((note) => (
                <article
                  className="note-card"
                  key={note._id}
                >
                  <div>
                    <h3>{note.title}</h3>

                    <p style={{ whiteSpace: "pre-wrap" }}>
                      {note.content || "No additional content."}
                    </p>

                    <small>
                      Updated{" "}
                      {note.updatedAt
                        ? new Date(
                            note.updatedAt
                          ).toLocaleDateString()
                        : "just now"}
                    </small>
                  </div>

                  <div className="note-card-actions">
                    <button
                      type="button"
                      onClick={() => startEditing(note)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="note-delete-button"
                      onClick={() => deleteNote(note._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </>
      )}
    </section>
  );
}
