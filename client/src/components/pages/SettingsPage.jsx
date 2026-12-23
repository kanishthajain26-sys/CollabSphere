
import { LogOut } from "lucide-react";

export default function SettingsPage({
  userName,
  profileUser,
  logout,
}) {
  return (
    <>
      <section className="welcome-row">
        <div>
          <h1>Settings</h1>
          <p className="welcome-description">
            Your account information and session controls.
          </p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Account</h2>
            <p>Your current profile.</p>
          </div>
        </div>

        <div style={{ padding: 20 }}>
          <p>
            <strong>Name:</strong> {userName}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {profileUser?.email || "Not available"}
          </p>

          <button className="primary-button" onClick={logout}>
            <LogOut size={17} /> Log out
          </button>
        </div>
      </section>
    </>
  );
}
