import { useEffect } from 'react'

export default function JobModal({ job, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!job) return null

  return (
    <div className="jnt-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="jnt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="jnt-modal__header">
          <h2 id="modal-title" className="jnt-modal__title">{job.title}</h2>
          <button type="button" className="jnt-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <p className="jnt-modal__company">{job.company}</p>
        <div className="jnt-modal__meta">
          <span>{job.location}</span>
          <span>{job.mode}</span>
          <span>{job.experience}</span>
          <span>{job.salaryRange}</span>
        </div>
        <div className="jnt-modal__skills">
          {job.skills.map((s) => (
            <span key={s} className="jnt-modal__skill">{s}</span>
          ))}
        </div>
        <p className="jnt-modal__description">{job.description}</p>
      </div>
    </div>
  )
}
