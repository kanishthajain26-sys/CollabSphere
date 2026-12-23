
import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarPage({ tasks = [] }) {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const getDateKey = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const tasksByDate = useMemo(() => {
    const grouped = {};

    tasks.forEach((task) => {
      const dueDate = task.dueDate || task.due;
      if (!dueDate) return;

      const dateKey = String(dueDate).slice(0, 10);

      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }

      grouped[dateKey].push(task);
    });

    return grouped;
  }, [tasks]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const selectedTasks = tasksByDate[selectedDate] || [];

  const todayKey = getDateKey(new Date());

  const changeMonth = (amount) => {
    setCurrentDate(new Date(year, month + amount, 1));
  };

  const formatSelectedDate = () => {
    const [y, m, d] = selectedDate.split("-").map(Number);

    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <>
      <section className="welcome-row">
        <div>
          <h1>Calendar</h1>
          <p className="welcome-description">
            View your project tasks by their due dates.
          </p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>{monthName}</h2>
            <p>Monthly task schedule</p>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="icon-button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="icon-button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div style={{ padding: 16 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
              gap: 6,
              textAlign: "center",
            }}
          >
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (day) => (
                <strong
                  key={day}
                  style={{ padding: "10px 0", fontSize: 13 }}
                >
                  {day}
                </strong>
              )
            )}

            {calendarDays.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} />;
              }

              const dateKey = getDateKey(
                new Date(year, month, day)
              );

              const dayTasks = tasksByDate[dateKey] || [];
              const isSelected = selectedDate === dateKey;
              const isToday = todayKey === dateKey;

              return (
                <button
                  type="button"
                  key={dateKey}
                  onClick={() => setSelectedDate(dateKey)}
                  style={{
                    minHeight: 76,
                    padding: 6,
                    borderRadius: 10,
                    border: isSelected
                      ? "2px solid var(--primary, #8b5cf6)"
                      : "1px solid var(--border-color, #ddd)",
                    background: isSelected
                      ? "rgba(139, 92, 246, 0.12)"
                      : "transparent",
                    color: "inherit",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <span
                    style={{
                      fontWeight: isToday || isSelected ? 700 : 400,
                    }}
                  >
                    {day}
                  </span>

                  {dayTasks.length > 0 && (
                    <span
                      style={{
                        fontSize: 11,
                        borderRadius: 20,
                        padding: "2px 6px",
                        background: "rgba(139, 92, 246, 0.18)",
                        color: "inherit",
                      }}
                    >
                      {dayTasks.length} tasks
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="panel" style={{ marginTop: 20 }}>
        <div className="panel-heading">
          <div>
            <h2>{formatSelectedDate()}</h2>
            <p>
              {selectedTasks.length} scheduled{" "}
              {selectedTasks.length === 1 ? "task" : "tasks"}
            </p>
          </div>
        </div>

        {selectedTasks.length === 0 ? (
          <p className="empty-state">
            <CalendarDays size={20} />
            No tasks scheduled for this date.
          </p>
        ) : (
          <div className="task-list">
            {selectedTasks.map((task) => (
              <div className="task-row" key={task._id}>
                <CalendarDays size={20} />

                <span className="task-copy">
                  <strong>{task.title}</strong>
                  <span>
                    {task.status || "To Do"} · {task.priority || "Medium"}
                  </span>
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
