import { useEffect, useState } from "react";
import "./dashboard.css";
import {
  PROJECTS_STORAGE_KEY,
  TASK_STORAGE_KEY,
} from "../../constants/storageKeys";

const staticMetricTiles = [
  { label: "Tasks Due Today", value: "63", trend: "18 marked complete" },
  { label: "Active Users", value: "142", trend: "12 new collaborators" },
  { label: "Reports Awaiting Review", value: "7", trend: "4 assigned to you" },
];

const pipeline = [
  { stage: "Ideation", count: 8 },
  { stage: "Planning", count: 11 },
  { stage: "Execution", count: 15 },
  { stage: "QA & Launch", count: 5 },
];

const meetings = [
  { time: "09:00", title: "Program Stand-up", team: "Projects" },
  { time: "11:30", title: "Sprint Planning", team: "Tasks" },
  { time: "13:00", title: "Stakeholder Sync", team: "Users" },
  { time: "16:00", title: "Insights Briefing", team: "Reports" },
];

const highlights = [
  {
    title: "Global Website Refresh",
    owner: "Projects Team",
    status: "Green",
    description: "Content freeze confirmed and rollout begins tomorrow.",
  },
  {
    title: "Quarterly Task Cleanup",
    owner: "Tasks Guild",
    status: "Amber",
    description: "Automation rules being tuned to reduce overdue build-up.",
  },
  {
    title: "User Provisioning Revamp",
    owner: "Users Ops",
    status: "Green",
    description: "SSO pilots complete; rollout to all regions next week.",
  },
  {
    title: "Compliance Report Suite",
    owner: "Reports Lab",
    status: "Red",
    description: "Waiting on data feeds from finance; ETA Friday.",
  },
];

function Dashboard({ isOpen }) {
  const [projectCount, setProjectCount] = useState(0);
  const [taskCount, setTaskCount] = useState(0);

  useEffect(() => {
    const readProjectsFromStorage = () => {
      try {
        const stored = localStorage.getItem(PROJECTS_STORAGE_KEY);
        if (!stored) return 0;
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed.length : 0;
      } catch (error) {
        console.warn("Failed to read project count", error);
        return 0;
      }
    };

    const syncCount = () => {
      setProjectCount(readProjectsFromStorage());
    };

    const handleProjectsUpdated = (event) => {
      if (event?.detail?.count !== undefined) {
        setProjectCount(event.detail.count);
      } else {
        syncCount();
      }
    };

    syncCount();
    window.addEventListener("progetto-projects-updated", handleProjectsUpdated);
    return () =>
      window.removeEventListener(
        "progetto-projects-updated",
        handleProjectsUpdated
      );
  }, []);

  useEffect(() => {
    const readTaskFromStorage = () => {
      try {
        const stored = localStorage.getItem(TASK_STORAGE_KEY);
        if (!stored) return 0;
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed.length : 0;
      } catch (error) {
        console.warn("Failed to read project count", error);
        return 0;
      }
    };

    const syncCount = () => {
      setTaskCount(readTaskFromStorage());
    };

    const handleTasksUpdated = (event) => {
      if (event?.detail?.count !== undefined) {
        setTaskCount(event.detail.count);
      } else {
        syncCount();
      }
    };

    syncCount();
    window.addEventListener("progetto-tasks-updated", handleTasksUpdated);
    return () =>
      window.removeEventListener("progetto-tasks-updated", handleTasksUpdated);
  }, []);

  return (
    <div className={`dashboard ${isOpen ? "open" : "closed"}`}>
      <section className="dashboard-hero">
        <div>
          <p className="dashboard-eyebrow">Portfolio Control Room</p>
          <h1>Good afternoon, Progetto Team</h1>
          <p className="dashboard-subtitle">
            Monitor delivery, unblock teams, and keep momentum across every
            initiative.
          </p>
          <div className="dashboard-hero-actions">
            <button className="dashboard-btn dashboard-btn--primary">
              Create Initiative
            </button>
            <button className="dashboard-btn dashboard-btn--ghost">
              View Roadmap
            </button>
          </div>
        </div>
        <div className="dashboard-hero-panel">
          <span className="hero-sparkline" aria-hidden="true" />
          <div>
            <h3>Release Window</h3>
            <p>3 launches scheduled in the next 48 hours.</p>
          </div>
        </div>
      </section>

      <section className="dashboard-metrics">
        <section className=" ">
          <article className="metric-card ">
            <p className="metric-label">Total Projects</p>
            <p className="metric-value">{projectCount}</p>
            <p className="metric-trend">Across workspace</p>
          </article>
          {/* {staticMetricTiles.map((tile) => (
          <article key={tile.label} className="metric-card">
            <p className="metric-label">{tile.label}</p>
            <p className="metric-value">{tile.value}</p>
            <p className="metric-trend">{tile.trend}</p>
          </article>
        ))} */}
        </section>
        <section className="">
          <article className="metric-card">
            <p className="metric-label">Total Tasks</p>
            <p className="metric-value">{taskCount}</p>
            <p className="metric-trend">Across workspace</p>
          </article>
        </section>

        <section className="">
          <article className="metric-card">
            <p className="metric-label">Total Users</p>
            <p className="metric-value">#</p>
            <p className="metric-trend">Across workspace</p>
          </article>
        </section>
      </section>

      <section className="dashboard-content">
        <div className="dashboard-card pipeline-card">
          <div className="card-header">
            <h3>Delivery Pipeline</h3>
            <span>Live snapshot</span>
          </div>
          <div className="pipeline-bars">
            {pipeline.map((stage) => (
              <div key={stage.stage} className="pipeline-row">
                <span className="pipeline-label">{stage.stage}</span>
                <div className="pipeline-track">
                  <div
                    className="pipeline-fill"
                    style={{ width: `${stage.count * 5}%` }}
                    aria-hidden="true"
                  />
                </div>
                <span className="pipeline-count">{stage.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card highlights-card">
          <div className="card-header">
            <h3>Highlights</h3>
            <span>Focus & signals</span>
          </div>
          <ul className="highlights-list">
            {highlights.map((item) => (
              <li key={item.title}>
                <div
                  className={`status-dot status-dot--${item.status.toLowerCase()}`}
                />
                <div>
                  <p className="highlight-title">{item.title}</p>
                  <p className="highlight-meta">
                    {item.owner} • Status {item.status}
                  </p>
                  <p className="highlight-description">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="dashboard-card meetings-card">
          <div className="card-header">
            <h3>Today's Syncs</h3>
            <span>All-hands</span>
          </div>
          <ul className="meetings-list">
            {meetings.map((meeting) => (
              <li key={meeting.title}>
                <div className="meeting-time">{meeting.time}</div>
                <div>
                  <p className="meeting-title">{meeting.title}</p>
                  <p className="meeting-team">{meeting.team}</p>
                </div>
                <button className="dashboard-btn dashboard-btn--ghost">
                  Join
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="dashboard-card digest-card">
          <div className="card-header">
            <h3>Team Pulse</h3>
            <span>Last 7 days</span>
          </div>
          <div className="pulse-grid">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day, index) => (
                <div key={day} className="pulse-column">
                  <div
                    className="pulse-bar"
                    style={{ height: `${40 + index * 8}px` }}
                    aria-hidden="true"
                  />
                  <span>{day}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
