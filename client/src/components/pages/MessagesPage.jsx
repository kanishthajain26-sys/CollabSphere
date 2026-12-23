
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { apiRequest } from "../../api";

export default function MessagesPage({
  projects = [],
  selectedProjectId = "",
  setSelectedProjectId,
  currentUser,
}) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  // Select the first available project when none is selected
  useEffect(() => {
    if (!selectedProjectId && projects.length > 0) {
      setSelectedProjectId?.(projects[0]._id);
    }
  }, [selectedProjectId, projects, setSelectedProjectId]);

  // Fetch messages and refresh them periodically
  useEffect(() => {
    if (!selectedProjectId) {
      setMessages([]);
      return;
    }

    let cancelled = false;
    let initialLoad = true;

    const loadMessages = async () => {
      try {
        const data = await apiRequest(
          `/messages/${selectedProjectId}`
        );

        if (!cancelled) {
          setMessages(data.messages || []);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load messages.");
        }
      } finally {
        if (!cancelled && initialLoad) {
          setLoading(false);
          initialLoad = false;
        }
      }
    };

    setLoading(true);
    setError("");
    setMessages([]);

    loadMessages();

    const interval = window.setInterval(loadMessages, 4000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [selectedProjectId]);

  // Keep the latest message visible
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Send a message
  const handleSendMessage = async (event) => {
    event.preventDefault();

    const text = draft.trim();

    if (!text || !selectedProjectId || sending) {
      return;
    }

    try {
      setSending(true);
      setError("");

      const data = await apiRequest(
        `/messages/${selectedProjectId}`,
        {
          method: "POST",
          body: JSON.stringify({ text }),
        }
      );

      if (data.savedMessage) {
        setMessages((previous) => [
          ...previous,
          data.savedMessage,
        ]);
      }

      setDraft("");
    } catch (err) {
      setError(err.message || "Unable to send message.");
    } finally {
      setSending(false);
    }
  };

  const currentUserId =
    currentUser?._id ||
    currentUser?.id ||
    currentUser?.userId ||
    "";

  return (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            <span className="live-dot" />
            TEAM COMMUNICATION
          </div>

          <h1>Messages</h1>

          <p className="welcome-description">
            Stay connected with your project team.
          </p>
        </div>
      </section>

      <section className="panel">
        <div
          className="panel-heading"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <h2>Team conversations</h2>
            <p>Select a project to view its messages.</p>
          </div>

          <select
            value={selectedProjectId}
            onChange={(event) =>
              setSelectedProjectId?.(event.target.value)
            }
            style={{
              minWidth: 180,
              padding: 10,
              borderRadius: 8,
              maxWidth: "100%",
            }}
          >
            <option value="">Select project</option>

            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        {projects.length === 0 ? (
          <p className="empty-state">
            Create a project or join a team project to start
            messaging.
          </p>
        ) : !selectedProjectId ? (
          <p className="empty-state">
            Please select a project to view conversations.
          </p>
        ) : (
          <>
            <div
              style={{
                height: 420,
                overflowY: "auto",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {loading && (
                <p className="empty-state">
                  Loading messages...
                </p>
              )}

              {!loading && messages.length === 0 && !error && (
                <p className="empty-state">
                  No messages yet. Start the conversation!
                </p>
              )}

              {messages.map((message) => {
                const senderId =
                  typeof message.sender === "object"
                    ? message.sender?._id
                    : message.sender;

                const isOwn =
                  currentUserId &&
                  String(senderId) === String(currentUserId);

                return (
                  <div
                    key={message._id}
                    style={{
                      display: "flex",
                      justifyContent: isOwn
                        ? "flex-end"
                        : "flex-start",
                    }}
                  >
                    <div
                      style={{
                        maxWidth: "75%",
                        padding: "10px 14px",
                        borderRadius: 12,
                        background: isOwn
                          ? "#6d4aff"
                          : "var(--card-bg, #eeeeF5)",
                        color: isOwn ? "#fff" : "inherit",
                        overflowWrap: "anywhere",
                      }}
                    >
                      <strong style={{ fontSize: 12 }}>
                        {isOwn
                          ? "You"
                          : message.sender?.name || "Team member"}
                      </strong>

                      <p
                        style={{
                          margin: "6px 0",
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {message.text}
                      </p>

                      <small style={{ opacity: 0.75 }}>
                        {message.createdAt
                          ? new Date(
                              message.createdAt
                            ).toLocaleString()
                          : ""}
                      </small>
                    </div>
                  </div>
                );
              })}

              <div ref={bottomRef} />
            </div>

            {error && (
              <p
                role="alert"
                style={{
                  color: "#dc4444",
                  padding: "0 16px",
                }}
              >
                {error}
              </p>
            )}

            <form
              onSubmit={handleSendMessage}
              style={{
                display: "flex",
                gap: 10,
                padding: 16,
                borderTop: "1px solid var(--border-color, #ddd)",
              }}
            >
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Write a message..."
                maxLength={2000}
                rows={2}
                disabled={sending}
                style={{
                  flex: 1,
                  resize: "vertical",
                  minWidth: 0,
                  padding: 12,
                  borderRadius: 8,
                }}
              />

              <button
                className="primary-button"
                type="submit"
                disabled={!draft.trim() || sending}
                style={{
                  alignSelf: "flex-end",
                }}
              >
                <Send size={17} />
                {sending ? "Sending..." : "Send"}
              </button>
            </form>
          </>
        )}
      </section>
    </>
  );
}
