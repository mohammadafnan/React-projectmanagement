import "./task.css";
import { useEffect, useState } from "react";
import { TASK_STORAGE_KEY } from "../../constants/storageKeys";

const initialTasks = [
  {
    id: 0,
    projectname: "Website Redesign",
    name: "revamp the marketing website with a new design system and improved conversion funnel.",
    status: "To Do",
    description:
      "Revamp the marketing website with a new design system and improved conversion funnel.",
    priority: "high",
  },
  {
    id: 1,
    projectname: "Mobile App Launch",
    name: "Plan and coordinate the public launch of the new mobile app across iOS and Android.",
    status: "in progress",
    description:
      "Plan and coordinate the public launch of the new mobile app across iOS and Android.",
    priority: "medium",
  },
  {
    id: 2,
    projectname: "Data Migration",
    name: "Migrate legacy customer data into the new CRM with zero downtime.",
    status: "done",
    description:
      "Migrate legacy customer data into the new CRM with zero downtime.",
    priority: "low",
  },
  {
    id: 3,
    projectname: "Onboarding Flow",
    name: "Redesign the product onboarding flow to reduce drop‑off and improve time‑to‑value.",
    status: "In review",
    description:
      "Redesign the product onboarding flow to reduce drop‑off and improve time‑to‑value.",
    priority: "high",
  },
  {
    id: 4,
    projectname: "Reporting Dashboard",
    name: "Build an executive reporting dashboard with real‑time KPIs for leadership.",
    status: "Backlog",
    description:
      "Build an executive reporting dashboard with real‑time KPIs for leadership.",
    priority: "medium",
  },
];

function Task({ isOpen }) {
  const [tasks, settasks] = useState(() => {
    try {
      const stored = localStorage.getItem(TASK_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (error) {
      console.warn("Failed to parse stored tasks", error);
    }
    localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(initialTasks));
    return initialTasks;
  });



  const toggletaskcard = () => {
    setIsshowcard(!isshowtaskcard);
  };

  useEffect(() => {
    try {
      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
      window.dispatchEvent("progetto-tasks-updated", {
        detail : {count: tasks.length }
      });
    } catch (error) {
      console.warn("Failed to parse stored tasks", error);
    }
  },[tasks]);


  const [task, setTaskname] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Open");
  const [priority, setPriority] = useState("Low");
  const [selectedProject, setSelectedProject] = useState("");
  const [isshowtaskcard, setIsshowcard] = useState(false);
  const [isSaving, setIsSaving] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState(null)

  const [cardActionId, setCardActionId] = useState(null)

  const getproject = localStorage.getItem("progetto-projects");
  const parsedproject = JSON.parse(getproject);

const handleSubmit = async (e) =>{
    e.preventDefault()

    const trimtask = task.trim();
    const trimdescription = description.trim()

if(!trimtask || !trimdescription || isSaving) return


setIsSaving(true)
const isEditing = editingTaskId !== null
if (isEditing) {
  setCardActionId(editingTaskId)
}




let updatedTasks
if (isEditing) {
    updatedTasks = tasks.map((task) =>
        task.id === editingTaskId
        ? {
            ...task,
            projectname : projectName,
            name: trimtask,
            status,
            description: trimdescription,
            priority,
            

          }
        : task
    )
  }

  else{
    const nextId = tasks.length ? Math.max(...tasks.map((p) => p.id)) + 1 : 0

    const projectObj = parsedproject.find(
        (p) => p.id.toString() === selectedProject
      );
      
      const projectName = projectObj ? projectObj.name : "";

    const newTask = {
        id: nextId,
        projectname : projectName,
        name: trimtask,
        status,
        description: trimdescription,
        priority,

      }
      updatedTasks = [newTask, ...tasks]
  }
  await new Promise((resolve) => setTimeout(resolve, 700))

  settasks(updatedTasks)
  setTaskname('')
  setDescription('')
  setStatus('Backlog')
  setPriority('Low')
//   setSelectedProject('')
  setEditingTaskId(null)
  setIsSaving(false)
  setCardActionId(null)
}


  return (
    <div className={`projects-page ${isOpen ? "open" : "closed"}`}>
      <div className="projects-page__header">
        <div>
          <h2 className="projects-page__title">Tasks</h2>
          <p className="projects-page__subtitle">
            Manage and prioritize your tasks with ease.
          </p>
        </div>
        <span>
          <i
            className={`material-icons ${
              isshowtaskcard ? "do_disturb_on" : "add_circle"
            }`}
            title={isshowtaskcard ? "Add Task form" : "Hide Task form"}
            onClick={toggletaskcard}
          >
            {isshowtaskcard ? "do_disturb_on" : "add_circle"}
          </i>
        </span>
      </div>

      <section
        className={`projects-create ${isshowtaskcard ? "show" : "closed"}`}
      >
        <form className="projects-create__card"  onSubmit={handleSubmit}>
          <div className="projects-create__grid">
            <div className="projects-field">
              <label className="projects-label" htmlFor="project-name">
                Select Project
              </label>
              <select
                className="projects-input"
                required
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
              >
                {parsedproject.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="projects-field">
              <label className="projects-label" htmlFor="project-name">
                Task Name
              </label>
              <input
                placeholder="Task Name"
                required
                type="text"
                value={task}
                onChange={(e) => setTaskname(e.target.value)}
                id="task-name"
                className="projects-input"
              />
            </div>
            <div className="projects-field">
              <label className="projects-label" htmlFor="project-name">
                Task Description
              </label>
              <input
                placeholder="Task Description"
                required
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                id="task-name"
                className="projects-input"
              />
            </div>
            <div className="projects-field">
              <label htmlFor="project-name" className="projects-label">
                Status
              </label>
              <select
                className="projects-input"
                required
                value={status}
                onChange={(v) => setStatus(v.target.value)}
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
                <option value="In Review">In Review</option>
                <option value="Backlog">Backlog</option>
              </select>
            </div>

            <div className="projects-field">
              <label htmlFor="project-name" className="projects-label">
                Priority
              </label>
              <select
                className="projects-input"
                required
                value={priority}
                onChange={(v) => setPriority(v.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
          <div className="projects-create__actions">
            <button type="submit" className="projects-button">
              Save
            </button>
          </div>
        </form>
      </section>

      <section className="projects-grid">
        {tasks.map((task) => {
          const statusClass = task.status.toLowerCase().replace(/\s+/g, "-");
          const priorityClass = task.priority
            .toLowerCase()
            .replace(/\s+/g, "-");
          return (
            <div className="project-card" key={task.id}>
              <span
                className={`project-card__status project-card__status--${statusClass}`}
              >
                {task.status}
              </span>
              <h2 className="project-card__title" title={task.name}>
                {task.name}
              </h2>
              <p className="project-card__projectname" title={task.projectname}>
                {task.projectname}
              </p>
              <p className="project-card__description" title={task.description}>
                {task.description}
              </p>
              <p
                className={`project-card__priority project-card__priority--${priorityClass}`}
                title={task.priority}
              >
                {task.priority}
              </p>
            </div>
          );
        })}{" "}
      </section>
    </div>
  );
}

export default Task;
