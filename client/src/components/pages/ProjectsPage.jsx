
import { Plus, ArrowUpRight } from "lucide-react";

import ProjectForm from "../dashboard/ProjectForm";
import ProjectList from "../dashboard/ProjectList";
import TaskForm from "../dashboard/TaskForm";
import TaskList from "../dashboard/TaskList";
import StatsCards from "../dashboard/StatsCards";

export default function ProjectsPage({
  projects,
  filteredProjects,
  tasks,
  teamMembers,
  completedTasks,
  pendingTasks,
  currentProject,
  selectedProjectId,
  setSelectedProjectId,
  setActivePage,
  userInitial,
  loading,
  showProjectForm,
  projectName,
  setProjectName,
  saveProject,
  resetProjectForm,
  editingProjectId,
  openNewProject,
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
  openNewTask,
  editProject,
  deleteProject,
  toggleTask,
  editTask,
  deleteTask,
}) {
  return (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            <span className="live-dot" />
            YOUR WORKSPACE AT A GLANCE
          </div>

          <h1>Projects</h1>

          <p className="welcome-description">
            Organize projects and keep your team moving.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={openNewProject}
        >
          <Plus size={18} /> New project
        </button>
      </section>

      <ProjectForm
        showProjectForm={showProjectForm}
        projectName={projectName}
        setProjectName={setProjectName}
        saveProject={saveProject}
        resetProjectForm={resetProjectForm}
        editingProjectId={editingProjectId}
        saving={saving}
      />

      <StatsCards
        projects={projects}
        completedTasks={completedTasks}
        tasks={tasks}
        teamMembers={teamMembers}
        pendingTasks={pendingTasks}
      />

      <section className="content-grid">
        <article className="panel projects-panel">
          <div className="panel-heading">
            <div>
              <h2>Projects in progress</h2>
              <p>Track progress and keep things moving.</p>
            </div>

            <button
              className="text-button"
              onClick={openNewProject}
            >
              <Plus size={16} /> New
            </button>
          </div>

          <div className="project-list">
            <ProjectList
              projects={filteredProjects}
              loading={loading}
              selectedProjectId={selectedProjectId}
              setSelectedProjectId={setSelectedProjectId}
              setActivePage={setActivePage}
              userInitial={userInitial}
              editProject={editProject}
              deleteProject={deleteProject}
            />
          </div>
        </article>

        <article className="panel tasks-panel">
          <div className="panel-heading">
            <div>
              <h2>{currentProject?.name || "Project tasks"}</h2>
              <p>
                {tasks.length} tasks in the selected project.
              </p>
            </div>

            <button
              className="primary-button"
              type="button"
              disabled={!selectedProjectId}
              onClick={openNewTask}
            >
              <Plus size={16} /> Add task
            </button>
          </div>

          <div style={{ padding: "0 16px 12px" }}>
            <label htmlFor="project-select">
              Selected project
            </label>

            <select
              id="project-select"
              value={selectedProjectId}
              onChange={(event) =>
                setSelectedProjectId(event.target.value)
              }
              style={{
                display: "block",
                width: "100%",
                marginTop: 6,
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

          <button
            className="all-tasks-button"
            onClick={() => setActivePage("My Tasks")}
          >
            Go to my tasks <ArrowUpRight size={16} />
          </button>
        </article>
      </section>
    </>
  );
}
