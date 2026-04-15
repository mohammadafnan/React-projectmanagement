import { useEffect, useState } from 'react'
import './project.css'
import { PROJECTS_STORAGE_KEY } from '../../constants/storageKeys'

const initialProjects = [
  {
    id: 0,
    name: 'Website Redesign',
    status: 'In progress',
    description:
      'Revamp the marketing website with a new design system and improved conversion funnel.',
    image:
      'https://images.pexels.com/photos/6476584/pexels-photo-6476584.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 1,
    name: 'Mobile App Launch',
    status: 'Planning',
    description:
      'Plan and coordinate the public launch of the new mobile app across iOS and Android.',
    image:
      'https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 2,
    name: 'Data Migration',
    status: 'Blocked',
    description:
      'Migrate legacy customer data into the new CRM with zero downtime.',
    image:
      'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 3,
    name: 'Onboarding Flow',
    status: 'In review',
    description:
      'Redesign the product onboarding flow to reduce drop‑off and improve time‑to‑value.',
    image:
      'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 4,
    name: 'Reporting Dashboard',
    status: 'Backlog',
    description:
      'Build an executive reporting dashboard with real‑time KPIs for leadership.',
    image:
      'https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
]

function Project({isOpen}) {
  const [projects, setProjects] = useState(() => {
    try {
      const stored = localStorage.getItem(PROJECTS_STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          return parsed
        }
      }
    } catch (error) {
      console.warn('Failed to parse stored projects', error)
    }

    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(initialProjects))
    return initialProjects
  })
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('Backlog')
  const [imagePreviewUrl, setImagePreviewUrl] = useState('')
  const [isShowcreateproject, setisShowcreateproject] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [editingProjectId, setEditingProjectId] = useState(null)
  const [cardActionId, setCardActionId] = useState(null)

 const toggleCreateProject = () => {
  setisShowcreateproject(!isShowcreateproject)
 }

  useEffect(() => {
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects))
      window.dispatchEvent(
        new CustomEvent('progetto-projects-updated', {
          detail: { count: projects.length },
        })
      )
    } catch (error) {
      console.warn('Failed to persist projects', error)
    }
  }, [projects])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedDescription = description.trim()

    if (!trimmedName || !trimmedDescription || isSaving) return

    setIsSaving(true)
    const isEditing = editingProjectId !== null
    if (isEditing) {
      setCardActionId(editingProjectId)
    }

    let updatedProjects
    if (isEditing) {
      updatedProjects = projects.map((project) =>
        project.id === editingProjectId
          ? {
              ...project,
              name: trimmedName,
              status,
              description: trimmedDescription,
              image:
                imagePreviewUrl ||
                project.image ||
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
            }
          : project
      )
    } else {
      const nextId = projects.length ? Math.max(...projects.map((p) => p.id)) + 1 : 0
      const newProject = {
        id: nextId,
        name: trimmedName,
        status,
        description: trimmedDescription,
        image:
          imagePreviewUrl ||
          'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
      }
      updatedProjects = [newProject, ...projects]
    }

    await new Promise((resolve) => setTimeout(resolve, 700))

    setProjects(updatedProjects)
    setName('')
    setDescription('')
    setStatus('Backlog')
    setImagePreviewUrl('')
    setEditingProjectId(null)
    setIsSaving(false)
    setCardActionId(null)
  }

  const handleImageChange = (file) => {
    if (!file) {
      setImagePreviewUrl('')
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreviewUrl(reader.result?.toString() || '')
    }
    reader.readAsDataURL(file)
  }

  const handleEdit = (project) => {
    setEditingProjectId(project.id)
    setName(project.name)
    setDescription(project.description)
    setStatus(project.status)
    setImagePreviewUrl(project.image || '')
    setisShowcreateproject(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (projectId) => {
    setCardActionId(projectId)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setProjects((prev) => prev.filter((project) => project.id !== projectId))
    if (editingProjectId === projectId) {
      setEditingProjectId(null)
      setName('')
      setDescription('')
      setStatus('Backlog')
      setImagePreviewUrl('')
    }
    setCardActionId(null)
  }

  const cancelEditing = () => {
    setEditingProjectId(null)
    setName('')
    setDescription('')
    setStatus('Backlog')
    setImagePreviewUrl('')
  }

  return (
    
    <div className={`projects-page ${isOpen ? 'open' : 'closed'}`}>
      {isSaving && (
        <div className="projects-overlay" role="alert" aria-live="assertive">
          <div className="projects-overlay__spinner" aria-hidden="true" />
          <p className="projects-overlay__text">Saving project…</p>
        </div>
      )}
      <div className="projects-page__header">
        <div>
          <h2 className="projects-page__title">Projects</h2>
          <p className="projects-page__subtitle">Create new projects and review existing work.</p>
        </div>
            <span><i className={`material-icons ${isShowcreateproject ? 'do_disturb_on' : 'add_circle'}`} title={isShowcreateproject ? 'Add Project form' : 'Hide Project form'} onClick={toggleCreateProject} >{isShowcreateproject ? 'do_disturb_on' : 'add_circle'}</i></span>

      </div> 

      <section  className={`projects-create ${isShowcreateproject ? 'show' : 'closed'}`} aria-label="Add project">
        <form className="projects-create__card" onSubmit={handleSubmit}>
          <div className="projects-create__grid">
            <div className="projects-field">
              <label className="projects-label" htmlFor="project-name">
                Name
              </label>
              <input
                id="project-name"
                className="projects-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Customer Portal Refresh"
                required
              />
            </div>
            <div className="projects-field ">
              <label className="projects-label" htmlFor="project-description">
                Description
              </label>
              <textarea
                id="project-description"
                className="projects-input projects-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this project about?"
                rows={0}
                required
              />
            </div>
        

            <div className="projects-field">
              <label className="projects-label" htmlFor="project-status">
                Status
              </label>
              <select
                id="project-status"
                className="projects-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Backlog">Backlog</option>
                <option value="Planning">Planning</option>
                <option value="In progress">In progress</option>
                <option value="In review">In review</option>
                <option value="Blocked">Blocked</option>
                <option value="Done">Done</option>
              </select>
            </div>



            <div className="projects-field projects-field--full">
              <label className="projects-label" htmlFor="project-image">
                Image
              </label>
              <input
                id="project-image"
                className="projects-input projects-input--file"
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(e.target.files?.[0] || null)}
              />

              <div className="projects-image-preview" aria-label="Image preview">
                {imagePreviewUrl ? (
                  <img
                    className="projects-image-preview__img"
                    src={imagePreviewUrl}
                    alt="New project preview"
                  />
                ) : (
                  <div className="projects-image-preview__empty">No image selected</div>
                )}
              </div>
            </div>
          </div>

          <div className="projects-create__actions">
            {editingProjectId !== null && (
              <button
                className="projects-button projects-button--secondary"
                type="button"
                onClick={cancelEditing}
                disabled={isSaving}
              >
                Cancel
              </button>
            )}
            <button className="projects-button" type="submit" disabled={isSaving}>
              {isSaving ? 'Saving…' : editingProjectId !== null ? 'Update Project' : 'Add Project'}
            </button>
          </div>
        </form>
      </section>

      <section className="projects-list" aria-label="Project list">
        <div className="projects-grid">
          {projects.map((project) => {
            const statusClass = project.status.toLowerCase().replace(/\s+/g, '-')

            return (
              <article className="project-card" key={project.id}>
                <div className="project-card__media">
                  <img className="project-card__image" src={project.image} alt={project.name} />
                  <div className="project-card__actions">
                    <button
                      type="button"
                      className="project-card__icon"
                      title="Edit project"
                      onClick={() => handleEdit(project)}
                      disabled={cardActionId === project.id}
                    >
                      <i className="material-icons actions">edit</i>
                    </button>
                    <button
                      type="button"
                      className="project-card__icon project-card__icon--danger"
                      title="Delete project"
                      onClick={() => handleDelete(project.id)}
                      disabled={cardActionId === project.id}
                    >
                      <i className="material-icons actions">delete</i>
                    </button>
                  </div>
                  {cardActionId === project.id && (
                    <div className="project-card__spinner" aria-live="polite">
                      <span className="project-card__spinner-circle" />
                    </div>
                  )}
                  <span className={`project-card__status project-card__status--${statusClass}`}>
                    {project.status}
                  </span>
                </div>
                <div className="project-card__body">
                  <h3 className="project-card__title">{project.name}</h3>
                  <p className="project-card__description">{project.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Project
