import { Pencil, Trash2 } from "lucide-react";

function TaskList({
  tasks = [],
  selectedProjectId,
  toggleTask,
  editTask,
  deleteTask,
}) {
  if (!selectedProjectId) {
    return (
      <p className="empty-state">
        Create or select a project to see its tasks.
      </p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="empty-state">
        No tasks in this project yet. Add your first task.
      </p>
    );
  }

  return (
    <>
      {tasks.map((task) => (
        <div
          className={`task-row ${
            task.status === "Done" ? "task-done" : ""
          }`}
          key={task._id}
        >
          <input
            type="checkbox"
            checked={task.status === "Done"}
            onChange={() => toggleTask(task)}
            aria-label={`Mark ${task.title} complete`}
          />

          <span className="task-copy">
            <strong>{task.title}</strong>

            <span>
              {task.priority || "Medium"} priority ·{" "}
              {task.status || "To Do"}
              {task.description
                ? ` · ${task.description}`
                : ""}
            </span>
          </span>

          <div className="task-row-actions">
            <button
              type="button"
              className="icon-button"
              title="Edit task"
              aria-label={`Edit ${task.title}`}
              onClick={() => editTask(task)}
            >
              <Pencil size={15} />
            </button>

            <button
              type="button"
              className="icon-button"
              title="Delete task"
              aria-label={`Delete ${task.title}`}
              onClick={() => deleteTask(task)}
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

export default TaskList;