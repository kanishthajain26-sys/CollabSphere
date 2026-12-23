import { FolderKanban, Pencil, Trash2 } from "lucide-react";

function ProjectList({
  projects = [],
  loading,
  selectedProjectId,
  setSelectedProjectId,
  setActivePage,
  userInitial,
  editProject,
  deleteProject,
}) {
  if (loading) {
    return <p className="empty-state">Loading projects...</p>;
  }

  if (projects.length === 0) {
    return (
      <p className="empty-state">
        No projects found. Create your first project.
      </p>
    );
  }

  return (
    <>
      {projects.map((project, index) => {
        const color =
          project.color || ["purple", "blue", "orange"][index % 3];

        const progress = Number(project.progress ?? 0);
        const safeProgress = Math.max(0, Math.min(100, progress));

        return (
          <div
            className="project-row"
            key={project._id}
            style={{
              outline:
                selectedProjectId === project._id
                  ? "1px solid #b8a6ff"
                  : "none",
              borderRadius: "12px",
              padding: "10px",
            }}
          >
            <button
              type="button"
              className={`project-symbol ${color}`}
              aria-label={`Select ${project.name}`}
              onClick={() => setSelectedProjectId(project._id)}
            >
              <FolderKanban size={20} />
            </button>

            <button
              type="button"
              className="project-details"
              style={{
                textAlign: "left",
                background: "transparent",
                border: 0,
                cursor: "pointer",
              }}
              onClick={() => {
                setSelectedProjectId(project._id);
                setActivePage("My Tasks");
              }}
            >
              <div className="project-title-row">
                <strong>{project.name}</strong>

                <span className={`category-tag ${color}`}>
                  {project.category || "Project"}
                </span>
              </div>

              <div className="progress-track">
                <div
                  className={`progress-fill ${color}`}
                  style={{ width: `${safeProgress}%` }}
                />
              </div>

              <div className="project-meta">
                <span>{progress}% complete</span>
                <span>Due {project.due || "Not set"}</span>
              </div>
            </button>

            <div className="member-stack">
              <span className="mini-avatar mini-0">
                {userInitial}
              </span>
            </div>

            <div className="project-row-actions">
              <button
                type="button"
                className="icon-button"
                aria-label={`Edit ${project.name}`}
                onClick={() => editProject(project)}
              >
                <Pencil size={16} />
              </button>

              <button
                type="button"
                className="icon-button"
                aria-label={`Delete ${project.name}`}
                onClick={() => deleteProject(project)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default ProjectList;