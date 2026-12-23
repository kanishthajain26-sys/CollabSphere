import { Menu, Search, Bell } from "lucide-react";

function Header({
  pageTitle,
  userInitial,
  search,
  setSearch,
  setMenuOpen,
  showNotifications,
  setShowNotifications,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="icon-button mobile-menu"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-slash">/</span>
          <strong>{pageTitle}</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="search-box">
          <Search size={17} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects..."
          />
        </label>

        <div className="notification-wrap">
          <button
            className="icon-button notification-button"
            onClick={() =>
              setShowNotifications((value) => !value)
            }
            aria-label="Notifications"
          >
            <Bell size={19} />
            <span className="notification-dot" />
          </button>

          {showNotifications && (
            <div className="notification-popover">
              <strong>Notifications</strong>
              <p>Your workspace is ready to organize.</p>
              <p>Check your project tasks for updates.</p>
            </div>
          )}
        </div>

        <div className="avatar avatar-top">
          {userInitial}
        </div>
      </div>
    </header>
  );
}

export default Header;