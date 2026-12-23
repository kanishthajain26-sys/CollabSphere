
import {
  FolderKanban,
  CircleCheck,
  Users,
  Clock,
} from "lucide-react";

function StatsCards({
  projects = [],
  completedTasks = 0,
  tasks = [],
  teamMembers = [],
  pendingTasks = 0,
}) {
  const stats = [
    {
      title: "Total projects",
      value: String(projects.length).padStart(2, "0"),
      footer: "Active workspace",
      icon: FolderKanban,
      color: "purple-bg",
      footerClass: "trend",
    },
    {
      title: "Tasks completed",
      value: String(completedTasks).padStart(2, "0"),
      total: `/ ${String(tasks.length).padStart(2, "0")}`,
      footer: "Keep it going",
      icon: CircleCheck,
      color: "green-bg",
      footerClass: "trend",
    },
    {
      title: "Team members",
      value: String(teamMembers.length),
      footer: "Loaded from workspace",
      icon: Users,
      color: "blue-bg",
      footerClass: "muted-text",
    },
    {
      title: "Pending tasks",
      value: String(pendingTasks).padStart(2, "0"),
      footer: "Tasks left to finish",
      icon: Clock,
      color: "orange-bg",
      footerClass: "muted-text",
    },
  ];

  return (
    <section className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article className="stat-card" key={stat.title}>
            <div className="stat-top">
              <span>{stat.title}</span>

              <div className={`stat-icon ${stat.color}`}>
                <Icon size={19} />
              </div>
            </div>

            <div className="stat-value">
              {stat.value}

              {stat.total && (
                <span className="stat-total">
                  {" "}{stat.total}
                </span>
              )}
            </div>

            <div className="stat-footer">
              <span className={stat.footerClass}>
                {stat.footer}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default StatsCards;
