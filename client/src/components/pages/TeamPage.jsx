
import { useState } from "react";
import { UserPlus, Trash2, Users } from "lucide-react";

export default function TeamPage({
  currentProject,
  currentUser,
  addProjectMember,
  removeProjectMember,
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("editor");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const projectMembers = currentProject?.members || [];

  const ownerId =
    currentProject?.owner?._id || currentProject?.owner;

  const currentUserId =
    currentUser?._id || currentUser?.id;

  const isOwner =
    ownerId &&
    currentUserId &&
    String(ownerId) === String(currentUserId);

  const owner = currentProject?.owner;

  const handleAddMember = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setError("Please enter a registered email address.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const data = await addProjectMember(email.trim(), role);

      setEmail("");
      setRole("editor");
      setSuccess(data.message || "Member added successfully.");
    } catch (err) {
      setError(err.message || "Unable to add member.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemoveMember = async (memberId) => {
    try {
      setError("");
      setSuccess("");

      const removed = await removeProjectMember(memberId);

      if (removed) {
        setSuccess("Team member removed successfully.");
      }
    } catch (err) {
      setError(err.message || "Unable to remove member.");
    }
  };

  if (!currentProject) {
    return (
      <>
        <section className="welcome-row">
          <div>
            <h1>Team</h1>
            <p className="welcome-description">
              Manage your project team members.
            </p>
          </div>
        </section>

        <section className="panel">
          <p className="empty-state">
            Please create or select a project first.
          </p>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            <span className="live-dot" />
            PROJECT COLLABORATION
          </div>

          <h1>Team</h1>

          <p className="welcome-description">
            Manage members of {currentProject.name}.
          </p>
        </div>
      </section>

      {isOwner && (
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Add team member</h2>
              <p>
                Invite an existing CollabSphere user to this project.
              </p>
            </div>

            <UserPlus size={22} />
          </div>

          <form
            onSubmit={handleAddMember}
            style={{
              padding: 16,
              display: "grid",
              gap: 14,
            }}
          >
            <div>
              <label htmlFor="member-email">
                Registered email address
              </label>

              <input
                id="member-email"
                type="email"
                placeholder="Enter team member email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                disabled={submitting}
                style={{
                  width: "100%",
                  marginTop: 7,
                  padding: 12,
                }}
              />
            </div>

            <div>
              <label htmlFor="member-role">
                Member role
              </label>

              <select
                id="member-role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                disabled={submitting}
                style={{
                  width: "100%",
                  marginTop: 7,
                  padding: 12,
                }}
              >
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={submitting}
            >
              <UserPlus size={17} />
              {submitting ? "Adding..." : "Add member"}
            </button>
          </form>
        </section>
      )}

      {error && (
        <p role="alert" style={{ color: "#dc4444", marginTop: 14 }}>
          {error}
        </p>
      )}

      {success && (
        <p role="status" style={{ color: "#16a34a", marginTop: 14 }}>
          {success}
        </p>
      )}

      <section className="panel" style={{ marginTop: 20 }}>
        <div className="panel-heading">
          <div>
            <h2>Project members</h2>
            <p>
              {projectMembers.length + (owner ? 1 : 0)} team members
            </p>
          </div>

          <Users size={22} />
        </div>

        <div className="team-grid">
          {owner && (
            <article className="note-card" key={owner._id || owner}>
              <div className="avatar">
                {(owner.name || owner.email || "U")
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <h3>{owner.name || "Project owner"}</h3>
              <p>{owner.email || ""}</p>

              <span className="badge">Project Owner</span>
            </article>
          )}

          {projectMembers.map((member) => {
            const user = member.user || {};
            const memberId = user._id || user;

            return (
              <article className="note-card" key={memberId}>
                <div className="avatar">
                  {(user.name || user.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <h3>{user.name || "Team member"}</h3>

                <p>{user.email || "No email provided"}</p>

                <p>
                  Role: {member.role || "editor"}
                </p>

                {isOwner && (
                  <button
                    type="button"
                    className="remove-member-btn"
                    onClick={() => handleRemoveMember(memberId)}
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                )}
              </article>
            );
          })}
        </div>

        {projectMembers.length === 0 && !owner && (
          <p className="empty-state">
            No team members added yet.
          </p>
        )}
      </section>
    </>
  );
}
