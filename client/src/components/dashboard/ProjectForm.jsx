
function ProjectForm({
  showProjectForm,
  projectName,
  setProjectName,
  saveProject,
  resetProjectForm,
  editingProjectId,
  saving,
}) {
  if (!showProjectForm) return null;

  return (
    <form className="new-project-form" onSubmit={saveProject}>
      <div>
        <strong>
          {editingProjectId ? "Edit project" : "Create a project"}
        </strong>
        <p>Give your project a name.</p>
      </div>

      <input
        autoFocus
        type="text"
        value={projectName}
        onChange={(event) => setProjectName(event.target.value)}
        placeholder="e.g. Portfolio Website"
        required
      />

      <button className="primary-button" type="submit" disabled={saving}>
        {saving
          ? "Saving..."
          : editingProjectId
            ? "Save changes"
            : "Create"}
      </button>

      <button
        type="button"
        className="icon-button"
        onClick={resetProjectForm}
        aria-label="Cancel project form"
      >
        Cancel
      </button>
    </form>
  );
}

export default ProjectForm;
