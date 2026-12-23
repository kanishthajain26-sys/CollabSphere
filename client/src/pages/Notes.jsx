import ReactMarkdown from "react-markdown";

import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Notes.css";

export default function Notes({ projectId, projects = [], onProjectChange }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [aiResult, setAiResult] = useState("");
const [aiLoading, setAiLoading] = useState("");
const [aiError, setAiError] = useState("");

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
      setNotes(data.notes || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setNotes([]);
    setEditingId(null);
    setTitle("");
    setContent("");
    loadNotes();
  }, [projectId]);

  function resetForm() {
    setTitle("");
    setContent("");
    setEditingId(null);
  }

  function startEditing(note) {
    setEditingId(note._id);
    setTitle(note.title);
    setContent(note.content || "");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!projectId) {
      setError("Please select a project first.");
      return;
    }

    if (!title.trim()) {
      setError("Please enter a note title.");
      return;
    }

    setSaving(true);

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
      } else {
        setNotes((previous) => [data.note, ...previous]);
      }

      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteNote(id) {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    setError("");

    try {
      await apiRequest(`/notes/${id}`, { method: "DELETE" });
      setNotes((previous) =>
        previous.filter((note) => note._id !== id)
      );

      if (editingId === id) resetForm();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAIAction(note, action) {
  setAiResult("");
  setAiError("");
  setAiLoading(`${note._id}-${action}`);

  try {
    const data = await apiRequest("/gemini/explain", {
      method: "POST",
      body: JSON.stringify({
        text: note.content,
        action,
        language: "simple English",
      }),
    });

    setAiResult(data.result);
  } catch (err) {
    setAiError(err.message);
  } finally {
    setAiLoading("");
  }
}


  return (
    <section className="notes-page">
      <div className="notes-heading">

        <div className="notes-project-selector">
  <label htmlFor="notes-project">Select Project</label>
  <select
    id="notes-project"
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
</div>
        <div>
          <h1>Project Notes</h1>
          <p>Keep your project ideas and important information together.</p>
        </div>
        <span className="notes-count">{notes.length} notes</span>
      </div>

      {error && <div className="notes-error">{error}</div>}

      {!projectId ? (
        <div className="notes-empty">
          <h3>Select a project</h3>
          <p>Please select a project to view and manage its notes.</p>
        </div>
      ) : (
        <>
          <form className="note-form" onSubmit={handleSubmit}>
            <h2>{editingId ? "Edit note" : "Create a note"}</h2>

            <label htmlFor="note-title">Title</label>
            <input
              id="note-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title"
              required
            />

            <label htmlFor="note-content">Content</label>
            
            <div className="markdown-editor">
  <div className="markdown-editor-input">
    <h3>Markdown Editor</h3>
    <textarea
      id="note-content"
      value={content}
      onChange={(e) => setContent(e.target.value)}
      placeholder="Write your notes using Markdown..."
      rows={8}
    />
  </div>

  <div className="markdown-preview">
    <h3>Live Preview</h3>
    <ReactMarkdown>
      {content || "Your Markdown preview will appear here."}
    </ReactMarkdown>
  </div>
</div>

            <div className="note-form-actions">
              <button type="submit" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update note"
                    : "Save note"}
              </button>

              {editingId && (
                <button type="button" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>


{aiError && (
  <div className="notes-error">{aiError}</div>
)}

{aiResult && (
  <div className="ai-result">
    <h3>Gemini AI Response</h3>
    <ReactMarkdown>{aiResult}</ReactMarkdown>

    <button
      type="button"
      onClick={() => setAiResult("")}
    >
      Close
    </button>
  </div>
)}

          <div className="notes-list">
            {loading ? (
              <p>Loading notes...</p>
            ) : notes.length === 0 ? (
              <div className="notes-empty">
                <h3>No notes yet</h3>
                <p>Create your first note using the form above.</p>
              </div>
            ) : (
              notes.map((note) => (
                <article className="note-card" key={note._id}>
                  <div>
                    <h3>{note.title}</h3>
                    <p>{note.content || "No additional content."}</p>
                    <small>
                      Updated{" "}
                      {note.updatedAt
                        ? new Date(note.updatedAt).toLocaleDateString()
                        : "just now"}
                    </small>
                  </div>

                  <div className="note-card-actions">

                    <button
  type="button"
  onClick={() => handleAIAction(note, "explain")}
  disabled={aiLoading !== ""}
>
  {aiLoading === `${note._id}-explain`
    ? "Explaining..."
    : "Explain with AI"}
</button>

<button
  type="button"
  onClick={() => handleAIAction(note, "improve")}
  disabled={aiLoading !== ""}
>
  {aiLoading === `${note._id}-improve`
    ? "Improving..."
    : "Suggest Improvements"}
</button>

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
