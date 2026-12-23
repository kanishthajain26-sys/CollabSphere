
export default function TeamPage({ teamMembers, removeMember }) {
  return (
    <>
      <section className="welcome-row">
        <div>
          <h1>Team</h1>
          <p className="welcome-description">
            Your available workspace members.
          </p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Team members</h2>
            <p>
              {teamMembers.length} member
              {teamMembers.length === 1 ? "" : "s"} loaded
            </p>
          </div>
        </div>

        {teamMembers.length === 0 ? (
          <p className="empty-state">
            No team members were returned by the current API.
            Your backend may need a dedicated team-members endpoint.
          </p>
        ) : (
          <div className="team-grid">
            {teamMembers.map((member) => (
              <article className="note-card" key={member._id}>
                <div className="avatar">
                  {(member.name || member.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <h3>{member.name || "Team member"}</h3>
                <p>{member.email || "No email provided"}</p>

                <button
                  type="button"
                  className="remove-member-btn"
                  onClick={() => removeMember(member._id)}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
