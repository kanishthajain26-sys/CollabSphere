
import {
  FolderKanban,
  CheckSquare,
  Users,
  CalendarDays,
  MessageSquare,
  NotebookPen,
  Settings,
  ArrowUpRight,
  MoreHorizontal,
  X,
  LogOut,
} from "lucide-react";

const navigation = [
  { label: "Projects", icon: FolderKanban },
  { label: "My Tasks", icon: CheckSquare },
  { label: "Team", icon: Users },
  { label: "Calendar", icon: CalendarDays },
  { label: "Messages", icon: MessageSquare },
  { label: "Notes", icon: NotebookPen },
  { label: "Files", icon: FolderKanban },
];

function Sidebar({
  activePage,
  setActivePage,
  menuOpen,
  setMenuOpen,
  setError,
  userInitial,
  userName,
  profileUser,
  showProfileMenu,
  setShowProfileMenu,
  handleLogout,
}) {
  const navigate = (page) => {
    setActivePage(page);
    setMenuOpen(false);
    setError("");
  };

  return (
    <>
      {menuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CollabSphere</h2>
            <span>TEAM WORKSPACE</span>
          </div>
          <button
            className="icon-button close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${
                activePage === label ? "active" : ""
              }`}
              onClick={() => navigate(label)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {label === "Messages" && (
                <span className="nav-badge">3</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-symbol">✦</div>
            <h3>Work better together</h3>
            <p>
              Keep your team and projects organized in one place.
            </p>
            <button onClick={() => navigate("Team")}>
              Explore workspace <ArrowUpRight size={15} />
            </button>
          </div>

          <button
            className={`nav-item ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => navigate("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar avatar-main">{userInitial}</div>
            <div className="profile-info">
              <strong>{userName}</strong>
              <span>{profileUser?.email || "Workspace user"}</span>
            </div>
            <button
              className="icon-button"
              aria-label="Profile menu"
              onClick={() =>
                setShowProfileMenu((value) => !value)
              }
            >
              <MoreHorizontal size={20} />
            </button>

            {showProfileMenu && (
              <div className="profile-menu">
                <button
                  className="profile-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
