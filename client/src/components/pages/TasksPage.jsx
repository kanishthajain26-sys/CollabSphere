
import { Plus } from "lucide-react";
import TaskForm from "../dashboard/TaskForm";
import TaskList from "../dashboard/TaskList";

export default function TasksPage({
  selectedProjectId,
  setSelectedProjectId,
  openNewTask,
  currentProject,
  completedTasks,
  pendingTasks,
  projects,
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
  tasks,
  toggleTask,
  editTask,
  deleteTask,
}) {
  return (
    <>
      <section className="welcome-row">
        <div>
          <h1>My Tasks</h1>
          <p className="welcome-description">
            Review and update tasks for the selected project.
          </p>
        </div>

        <button
          className="primary-button"
          disabled={!selectedProjectId}
          onClick={openNewTask}
        >
          <Plus size={18} /> Add task
        </button>
      </section>

      <section className="panel tasks-panel">
        <div className="panel-heading">
          <div>
            <h2>{currentProject?.name || "Select a project"}</h2>
            <p>
              {completedTasks} completed · {pendingTasks} remaining
            </p>
          </div>
        </div>

        <div style={{ padding: 16 }}>
          <label htmlFor="task-project-select">Project</label>

          <select
            id="task-project-select"
            value={selectedProjectId}
            onChange={(event) =>
              setSelectedProjectId(event.target.value)
            }
            style={{
              display: "block",
              width: "100%",
              marginTop: 8,
              padding: 10,
            }}
          >
            <option value="">Choose a project</option>

            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <TaskForm
          showTaskForm={showTaskForm}
          taskTitle={taskTitle}
          setTaskTitle={setTaskTitle}
          taskDescription={taskDescription}
          setTaskDescription={setTaskDescription}
          taskPriority={taskPriority}
          setTaskPriority={setTaskPriority}
          taskStatus={taskStatus}
          setTaskStatus={setTaskStatus}
          taskDueDate={taskDueDate}
          setTaskDueDate={setTaskDueDate}
          saveTask={saveTask}
          resetTaskForm={resetTaskForm}
          editingTaskId={editingTaskId}
          saving={saving}
        />

        <div className="task-list">
          <TaskList
            tasks={tasks}
            selectedProjectId={selectedProjectId}
            toggleTask={toggleTask}
            editTask={editTask}
            deleteTask={deleteTask}
          />
        </div>
      </section>
    </>
  );
}
