
export default function MessagesPage() {
  return (
    <>
      <section className="welcome-row">
        <div>
          <h1>Messages</h1>
          <p className="welcome-description">
            Your workspace communication area.
          </p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Team conversations</h2>
            <p>Messaging interface ready for integration.</p>
          </div>
        </div>

        <p className="empty-state">
          Real-time messaging is not connected yet. A messages backend
          and conversation model are needed to send and save messages.
        </p>
      </section>
    </>
  );
}
