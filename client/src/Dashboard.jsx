
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

import Sidebar from "./components/dashboard/Sidebar";
import Header from "./components/dashboard/Header";
import DashboardPages from "./components/pages/DashboardPages";

import "./App.css";

const API = import.meta.env.DEV
  ? "http://localhost:5002/api"
  : "https://collabsphere-82ia.onrender.com/api";

function Dashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("Projects");
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");

  const [profileUser, setProfileUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);

  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);

  const [projectName, setProjectName] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [taskStatus, setTaskStatus] = useState("To Do");
  const [taskDueDate, setTaskDueDate] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const userName = profileUser?.name || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  // API request
  const request = useCallback(
    async (path, options = {}) => {
      const currentToken = localStorage.getItem("token");

      if (!currentToken) {
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        throw new Error("Please log in again.");
      }

      const response = await fetch(`${API}${path}`, {
        ...options,
        headers: {
          ...(options.body
            ? { "Content-Type": "application/json" }
            : {}),
          Authorization: `Bearer ${currentToken}`,
          ...options.headers,
        },
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        throw new Error("Your session expired. Please log in again.");
      }

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      return data;
    },
    [navigate]
  );

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  // Load profile and projects
  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    let cancelled = false;

    async function loadInitialData() {
      setLoading(true);
      setError("");

      try {
        const [profileData, projectData] = await Promise.all([
          request("/auth/profile"),
          request("/projects"),
        ]);

        if (cancelled) return;

        if (profileData.user) {
          setProfileUser(profileData.user);
          localStorage.setItem(
            "user",
            JSON.stringify(profileData.user)
          );
        }

        const loadedProjects = projectData.projects || [];
        setProjects(loadedProjects);

        setSelectedProjectId((current) => {
          if (
            current &&
            loadedProjects.some((project) => project._id === current)
          ) {
            return current;
          }

          return loadedProjects[0]?._id || "";
        });
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitialData();

    return () => {
      cancelled = true;
    };
  }, [token, navigate, request]);

  // Load tasks
  useEffect(() => {
    if (!selectedProjectId || !token) {
      setTasks([]);
      return;
    }

    let cancelled = false;

    async function loadTasks() {
      try {
        const data = await request(
          `/tasks/project/${selectedProjectId}`
        );

        if (!cancelled) {
          setTasks(data.tasks || []);
        }
      } catch (err) {
        if (!cancelled) {
          setTasks([]);
          setError(err.message);
        }
      }
    }

    loadTasks();

    return () => {
      cancelled = true;
    };
  }, [selectedProjectId, token, request]);

  // Load team members
  useEffect(() => {
    let cancelled = false;

    async function loadTeamMembers() {
      try {
        const data = await request("/tasks/users");

        if (!cancelled) {
          setTeamMembers(data.users || []);
        }
      } catch {
        if (!cancelled) setTeamMembers([]);
      }
    }

    if (token) loadTeamMembers();

    return () => {
      cancelled = true;
    };
  }, [token, request]);

  // Remove team member
  const removeMember = async (memberId) => {
    const confirmRemove = window.confirm(
      "Are you sure you want to remove this team member?"
    );

    if (!confirmRemove) return;

    try {
      await request(`/tasks/users/${memberId}`, {
        method: "DELETE",
      });

      setTeamMembers((previous) =>
        previous.filter((member) => member._id !== memberId)
      );

      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

// Add a member to the selected project
const addProjectMember = async (email, role) => {
  if (!selectedProjectId) {
    throw new Error("Please select a project.");
  }

  try {
    const data = await request(
      `/projects/${selectedProjectId}/members`,
      {
        method: "POST",
        body: JSON.stringify({ email, role }),
      }
    );

    if (data.project) {
      setProjects((previous) =>
        previous.map((project) =>
          project._id === selectedProjectId
            ? data.project
            : project
        )
      );
    }

    setError("");
    return data;
  } catch (err) {
    setError(err.message);
    throw err;
  }
};

// Remove a member from the selected project
const removeProjectMember = async (memberId) => {
  if (!selectedProjectId) return false;

  const confirmRemove = window.confirm(
    "Are you sure you want to remove this project member?"
  );

  if (!confirmRemove) return false;

  try {
    await request(
      `/projects/${selectedProjectId}/members/${memberId}`,
      {
        method: "DELETE",
      }
    );

    setProjects((previous) =>
      previous.map((project) =>
        project._id === selectedProjectId
          ? {
              ...project,
              members: (project.members || []).filter(
                (member) =>
                  String(
                    member.user?._id || member.user
                  ) !== String(memberId)
              ),
            }
          : project
      )
    );

    setError("");
    return true;
  } catch (err) {
    setError(err.message);
    throw err;
  }
};

  // Logout from settings
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  // Project and task calculations
  const filteredProjects = projects.filter((project) =>
    (project.name || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const completedTasks = tasks.filter(
    (task) => task.status === "Done"
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  const currentProject =
    projects.find(
      (project) => project._id === selectedProjectId
    ) || null;

  // Project form
  const resetProjectForm = () => {
    setShowProjectForm(false);
    setEditingProjectId(null);
    setProjectName("");
  };

  const saveProject = async (event) => {
    event.preventDefault();

    if (!projectName.trim()) return;

    setSaving(true);
    setError("");

    try {
      const editing = Boolean(editingProjectId);

      const data = await request(
        editing ? `/projects/${editingProjectId}` : "/projects",
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify({ name: projectName.trim() }),
        }
      );

      if (!data.project) {
        throw new Error("The server did not return the saved project.");
      }

      const savedProject = data.project;

      setProjects((previous) =>
        editing
          ? previous.map((project) =>
              project._id === editingProjectId
                ? savedProject
                : project
            )
          : [...previous, savedProject]
      );

      setSelectedProjectId(savedProject._id);
      setActivePage("Projects");
      resetProjectForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const editProject = (project) => {
    setEditingProjectId(project._id);
    setProjectName(project.name || "");
    setError("");
    setShowProjectForm(true);
  };

  const deleteProject = async (project) => {
    if (!project._id) return;

    if (!window.confirm(`Delete "${project.name}"?`)) return;

    try {
      setError("");

      await request(`/projects/${project._id}`, {
        method: "DELETE",
      });

      const remaining = projects.filter(
        (item) => item._id !== project._id
      );

      setProjects(remaining);

      if (selectedProjectId === project._id) {
        setSelectedProjectId(remaining[0]?._id || "");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // Task form
  const resetTaskForm = () => {
    setShowTaskForm(false);
    setEditingTaskId(null);
    setTaskTitle("");
    setTaskDescription("");
    setTaskPriority("Medium");
    setTaskStatus("To Do");
    setTaskDueDate("");
    setAssignedTo("");
  };

  // Save task
  const saveTask = async (event) => {
    event.preventDefault();

    if (!selectedProjectId) {
      setError("Create or select a project first.");
      return;
    }

    if (!taskTitle.trim()) return;

    setSaving(true);
    setError("");

    try {
      const editing = Boolean(editingTaskId);

      const body = {
        title: taskTitle.trim(),
        description: taskDescription.trim(),
        priority: taskPriority,
        status: taskStatus,
        dueDate: taskDueDate || null,
        ...(editing ? {} : { project: selectedProjectId }),
        assignedTo: assignedTo || null,
      };

      const data = await request(
        editing ? `/tasks/${editingTaskId}` : "/tasks",
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify(body),
        }
      );

      if (!data.task) {
        throw new Error("The server did not return the saved task.");
      }

      setTasks((previous) =>
        editing
          ? previous.map((task) =>
              task._id === editingTaskId ? data.task : task
            )
          : [data.task, ...previous]
      );

      resetTaskForm();
      setActivePage("My Tasks");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Edit task
  const editTask = (task) => {
    setEditingTaskId(task._id);
    setTaskTitle(task.title || "");
    setTaskDescription(task.description || "");
    setTaskPriority(task.priority || "Medium");
    setTaskStatus(task.status || "To Do");

    setTaskDueDate(
      task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : ""
    );

    setAssignedTo(
      typeof task.assignedTo === "object"
        ? task.assignedTo?._id || ""
        : task.assignedTo || ""
    );

    setError("");
    setShowTaskForm(true);
  };

  // Toggle task status
  const toggleTask = async (task) => {
    const nextStatus =
      task.status === "Done" ? "To Do" : "Done";

    try {
      setError("");

      const data = await request(`/tasks/${task._id}`, {
        method: "PUT",
        body: JSON.stringify({ status: nextStatus }),
      });

      if (data.task) {
        setTasks((previous) =>
          previous.map((item) =>
            item._id === task._id ? data.task : item
          )
        );
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const deleteTask = async (task) => {
    if (!window.confirm(`Delete task "${task.title}"?`)) return;

    try {
      setError("");

      await request(`/tasks/${task._id}`, {
        method: "DELETE",
      });

      setTasks((previous) =>
        previous.filter((item) => item._id !== task._id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Open forms
  function openNewProject() {
    setEditingProjectId(null);
    setProjectName("");
    setError("");
    setShowProjectForm(true);
  }

  function openNewTask() {
    setEditingTaskId(null);
    setTaskTitle("");
    setTaskDescription("");
    setTaskPriority("Medium");
    setTaskStatus("To Do");
    setTaskDueDate("");
    setAssignedTo("");
    setError("");
    setShowTaskForm(true);
  }

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        setError={setError}
        userInitial={userInitial}
        userName={userName}
        profileUser={profileUser}
        showProfileMenu={showProfileMenu}
        setShowProfileMenu={setShowProfileMenu}
        handleLogout={handleLogout}
      />

      <main className="main-area">
        <Header
          pageTitle={activePage}
          userInitial={userInitial}
          search={search}
          setSearch={setSearch}
          setMenuOpen={setMenuOpen}
          showNotifications={showNotifications}
          setShowNotifications={setShowNotifications}
        />

        <div className="page-content">
          {error && (
            <div className="form-hint" role="alert">
              {error}
              <button
                type="button"
                className="icon-button"
                aria-label="Dismiss error"
                onClick={() => setError("")}
              >
                <X size={15} />
              </button>
            </div>
          )}

          <DashboardPages
            activePage={activePage}
            selectedProjectId={selectedProjectId}
            setSelectedProjectId={setSelectedProjectId}
            projects={projects}
            openNewTask={openNewTask}
            currentProject={currentProject}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
            tasks={tasks}
            toggleTask={toggleTask}
            editTask={editTask}
            deleteTask={deleteTask}
            teamMembers={teamMembers}
removeMember={removeMember}
addProjectMember={addProjectMember}
removeProjectMember={removeProjectMember}
            userName={userName}
            profileUser={profileUser}
            logout={logout}
            filteredProjects={filteredProjects}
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
            editProject={editProject}
            deleteProject={deleteProject}
          />

          <footer className="footer">
            <span>© 2026 CollabSphere</span>
            <span>
              Built for better teamwork{" "}
              <span className="footer-star">✦</span>
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
