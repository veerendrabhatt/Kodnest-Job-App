import { useState, useCallback } from 'react'
import { JOBS } from '../data/jobs'
import { useSavedJobs } from '../hooks/useSavedJobs'
import { useJobStatus } from '../hooks/useJobStatus'
import JobCard from '../components/JobCard'
import JobModal from '../components/JobModal'
import Toast from '../components/Toast'

export default function Saved() {
  const { savedIds, unsave, isSaved } = useSavedJobs()
  const { getStatus, setStatus } = useJobStatus()
  const [modalJob, setModalJob] = useState(null)
  const [toast, setToast] = useState(null)

  const savedJobs = JOBS.filter((j) => savedIds.includes(j.id))

  const handleApply = useCallback((url) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }, [])

  const handleStatusChange = useCallback((jobId, newStatus, job) => {
    setStatus(jobId, newStatus, job)
    if (['Applied', 'Rejected', 'Selected'].includes(newStatus)) {
      setToast({ message: `Status updated: ${newStatus}` })
    }
  }, [setStatus])

  if (savedJobs.length === 0) {
    return (
      <section className="jnt-page jnt-page--wide">
        <h1 className="jnt-page__headline">Saved</h1>
        <div className="kn-empty jnt-empty">
          <p className="kn-empty__message">
            Jobs you save will appear here. Browse the Dashboard and save jobs to get started.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="jnt-page jnt-page--wide">
      <h1 className="jnt-page__headline">Saved</h1>
      <p className="jnt-page__subtext">{savedJobs.length} saved job{savedJobs.length !== 1 ? 's' : ''}</p>

      <div className="jnt-grid">
        {savedJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={true}
            matchScore={null}
            status={getStatus(job.id)}
            onStatusChange={handleStatusChange}
            onView={setModalJob}
            onSave={() => {}}
            onUnsave={unsave}
            onApply={handleApply}
          />
        ))}
      </div>

      {modalJob && (
        <JobModal job={modalJob} onClose={() => setModalJob(null)} />
      )}

      {toast && (
        <Toast
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  )
}
