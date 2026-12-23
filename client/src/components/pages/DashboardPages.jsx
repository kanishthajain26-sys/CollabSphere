
import Notes from "../../pages/Notes";
import Files from "../../pages/Files";

import ProjectsPage from "./ProjectsPage";
import TasksPage from "./TasksPage";
import TeamPage from "./TeamPage";
import CalendarPage from "./CalendarPage";
import MessagesPage from "./MessagesPage";
import SettingsPage from "./SettingsPage";

export default function DashboardPages({
  activePage,
  selectedProjectId,
  setSelectedProjectId,
  projects,
  openNewTask,
  currentProject,
  completedTasks,
  pendingTasks,
  tasks,
  toggleTask,
  editTask,
  deleteTask,
  teamMembers,
  removeMember,
  addProjectMember,
  removeProjectMember,
  userName,
  profileUser,
  logout,
  filteredProjects,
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
  editProject,
  deleteProject,
}) {
  if (activePage === "Notes") {
    return (
      <Notes
        projectId={selectedProjectId}
        projects={projects}
        onProjectChange={setSelectedProjectId}
      />
    );
  }

  if (activePage === "Files") {
    return (
      <Files
        projectId={selectedProjectId}
        projects={projects}
      />
    );
  }

  if (activePage === "My Tasks") {
    return (
      <TasksPage
        selectedProjectId={selectedProjectId}
        setSelectedProjectId={setSelectedProjectId}
        openNewTask={openNewTask}
        currentProject={currentProject}
        completedTasks={completedTasks}
        pendingTasks={pendingTasks}
        projects={projects}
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
        tasks={tasks}
        toggleTask={toggleTask}
        editTask={editTask}
        deleteTask={deleteTask}
      />
    );
  }

  if (activePage === "Team") {
    return (
      <TeamPage
        teamMembers={teamMembers}
        currentProject={currentProject}
        selectedProjectId={selectedProjectId}
        addProjectMember={addProjectMember}
        removeProjectMember={removeProjectMember}
        currentUser={profileUser}
      />
    );
  }

  if (activePage === "Calendar") {
    return <CalendarPage tasks={tasks} />;
  }

  if (activePage === "Messages") {
    return (
      <MessagesPage
        projects={projects}
        selectedProjectId={selectedProjectId}
        setSelectedProjectId={setSelectedProjectId}
        currentUser={profileUser}
      />
    );
  }

  if (activePage === "Settings") {
    return (
      <SettingsPage
        userName={userName}
        profileUser={profileUser}
        logout={logout}
      />
    );
  }

  return (
    <ProjectsPage
      projects={projects}
      filteredProjects={filteredProjects}
      tasks={tasks}
      teamMembers={teamMembers}
      completedTasks={completedTasks}
      pendingTasks={pendingTasks}
      currentProject={currentProject}
      selectedProjectId={selectedProjectId}
      setSelectedProjectId={setSelectedProjectId}
      setActivePage={setActivePage}
      userInitial={userInitial}
      loading={loading}
      showProjectForm={showProjectForm}
      projectName={projectName}
      setProjectName={setProjectName}
      saveProject={saveProject}
      resetProjectForm={resetProjectForm}
      editingProjectId={editingProjectId}
      openNewProject={openNewProject}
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
      openNewTask={openNewTask}
      editProject={editProject}
      deleteProject={deleteProject}
      toggleTask={toggleTask}
      editTask={editTask}
      deleteTask={deleteTask}
    />
  );
}
