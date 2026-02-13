import { getScoreBadgeClass } from '../utils/matchScore'

const STATUS_OPTIONS = ['Not Applied', 'Applied', 'Rejected', 'Selected']

export default function JobCard({
  job,
  isSaved,
  matchScore,
  status,
  onStatusChange,
  onView,
  onSave,
  onUnsave,
  onApply,
}) {
  const postedText = job.postedDaysAgo === 0
    ? 'Today'
    : job.postedDaysAgo === 1
    ? '1 day ago'
    : `${job.postedDaysAgo} days ago`

  const scoreClass = matchScore != null ? getScoreBadgeClass(matchScore) : null
  const currentStatus = status || 'Not Applied'

  const handleStatusClick = (newStatus) => {
    if (newStatus !== currentStatus) {
      onStatusChange?.(job.id, newStatus, job)
    }
  }

  const statusClass = `jnt-status--${currentStatus.toLowerCase().replace(/\s/g, '-')}`

  return (
    <article className="jnt-card">
      <div className="jnt-card__header">
        <h3 className="jnt-card__title">{job.title}</h3>
        <div className="jnt-card__badges">
          {scoreClass != null && (
            <span className={`jnt-score jnt-score-badge ${scoreClass}`}>
              {matchScore}
            </span>
          )}
          <span className="jnt-badge jnt-badge--source">{job.source}</span>
        </div>
      </div>
      <p className="jnt-card__company">{job.company}</p>
      <p className="jnt-card__meta">
        {job.location} · {job.mode} · {job.experience}
      </p>
      <p className="jnt-card__salary">{job.salaryRange}</p>
      <p className="jnt-card__posted">{postedText}</p>

      <div className="jnt-card__status-group">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`jnt-status-btn ${opt === currentStatus ? `jnt-status-btn--active ${statusClass}` : 'jnt-status-btn--inactive'}`}
            onClick={() => handleStatusClick(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="jnt-card__actions">
        <button type="button" className="kn-btn kn-btn--secondary" onClick={() => onView(job)}>
          View
        </button>
        <button
          type="button"
          className={`kn-btn ${isSaved ? 'kn-btn--primary' : 'kn-btn--secondary'}`}
          onClick={() => (isSaved ? onUnsave(job.id) : onSave(job.id))}
        >
          {isSaved ? 'Saved' : 'Save'}
        </button>
        <button
          type="button"
          className="kn-btn kn-btn--primary"
          onClick={() => onApply(job.applyUrl)}
        >
          Apply
        </button>
      </div>
    </article>
  )
}
