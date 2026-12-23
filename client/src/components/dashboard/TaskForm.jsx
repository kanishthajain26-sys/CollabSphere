
function TaskForm({
  showTaskForm,
  taskTitle,
  setTaskTitle,
  taskDescription,
  setTaskDescription,
  taskPriority,
  setTaskPriority,
  taskStatus,
  setTaskStatus,
  taskDueDate,
  setTaskDueDate,
  saveTask,
  resetTaskForm,
  editingTaskId,
  saving,
}) {
  if (!showTaskForm) return null;

  return (
    <form
      className="new-project-form"
      onSubmit={saveTask}
      style={{ margin: 16 }}
    >
      <strong>{editingTaskId ? "Edit task" : "Create a task"}</strong>

      <input
        autoFocus
        value={taskTitle}
        onChange={(event) => setTaskTitle(event.target.value)}
        placeholder="Task title"
        required
      />

      <textarea
        value={taskDescription}
        onChange={(event) => setTaskDescription(event.target.value)}
        placeholder="Description (optional)"
        rows={3}
      />

      <label htmlFor="task-priority">Priority</label>
      <select
        id="task-priority"
        value={taskPriority}
        onChange={(event) => setTaskPriority(event.target.value)}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <label htmlFor="task-status">Status</label>
      <select
        id="task-status"
        value={taskStatus}
        onChange={(event) => setTaskStatus(event.target.value)}
      >
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <label htmlFor="task-due-date">Due date (optional)</label>
      <input
        id="task-due-date"
        type="date"
        value={taskDueDate}
        onChange={(event) => setTaskDueDate(event.target.value)}
      />

      <button className="primary-button" type="submit" disabled={saving}>
        {saving ? "Saving..." : editingTaskId ? "Save task" : "Create task"}
      </button>

      <button
        type="button"
        className="icon-button"
        onClick={resetTaskForm}
        aria-label="Cancel task form"
      >
        Cancel
      </button>
    </form>
  );
}

export default TaskForm;
