import { useState, useMemo, useCallback } from 'react'
import { JOBS } from '../data/jobs'
import { useSavedJobs } from '../hooks/useSavedJobs'
import { usePreferences } from '../hooks/usePreferences'
import { useJobStatus } from '../hooks/useJobStatus'
import { computeMatchScore } from '../utils/matchScore'
import JobCard from '../components/JobCard'
import JobModal from '../components/JobModal'
import FilterBar from '../components/FilterBar'
import Toast from '../components/Toast'

function extractSalarySortValue(salaryRange) {
  if (!salaryRange) return 0
  const str = String(salaryRange)
  const match = str.match(/(\d+)/)
  return match ? Number(match[1]) : 0
}

export default function Dashboard() {
  const { save, unsave, isSaved } = useSavedJobs()
  const { preferences, hasPreferences } = usePreferences()
  const { getStatus, setStatus } = useJobStatus()
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [mode, setMode] = useState('')
  const [experience, setExperience] = useState('')
  const [source, setSource] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sort, setSort] = useState('latest')
  const [showOnlyMatches, setShowOnlyMatches] = useState(false)
  const [modalJob, setModalJob] = useState(null)
  const [toast, setToast] = useState(null)

  const locations = useMemo(() => {
    const set = new Set(JOBS.map((j) => j.location))
    return [...set].sort()
  }, [])

  const jobsWithScores = useMemo(() => {
    return JOBS.map((job) => ({
      ...job,
      matchScore: computeMatchScore(job, preferences),
    }))
  }, [preferences])

  const filteredAndSorted = useMemo(() => {
    let list = [...jobsWithScores]

    if (keyword.trim()) {
      const k = keyword.trim().toLowerCase()
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(k) ||
          j.company.toLowerCase().includes(k)
      )
    }

    if (location) list = list.filter((j) => j.location === location)
    if (mode) list = list.filter((j) => j.mode.toLowerCase() === mode)
    if (experience) list = list.filter((j) => j.experience === experience)
    if (source) list = list.filter((j) => j.source === source)

    if (statusFilter) {
      list = list.filter((j) => getStatus(j.id) === statusFilter)
    }

    if (hasPreferences && showOnlyMatches) {
      const threshold = preferences?.minMatchScore ?? 40
      list = list.filter((j) => j.matchScore >= threshold)
    }

    if (sort === 'latest') list.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo)
    else if (sort === 'oldest') list.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo)
    else if (sort === 'match') list.sort((a, b) => b.matchScore - a.matchScore)
    else if (sort === 'salary-high') {
      list.sort(
        (a, b) => extractSalarySortValue(b.salaryRange) - extractSalarySortValue(a.salaryRange)
      )
    } else if (sort === 'salary-low') {
      list.sort(
        (a, b) => extractSalarySortValue(a.salaryRange) - extractSalarySortValue(b.salaryRange)
      )
    }

    return list
  }, [
    jobsWithScores,
    keyword,
    location,
    mode,
    experience,
    source,
    statusFilter,
    getStatus,
    sort,
    showOnlyMatches,
    hasPreferences,
    preferences?.minMatchScore,
  ])

  const handleApply = useCallback((url) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }, [])

  const handleStatusChange = useCallback((jobId, newStatus, job) => {
    setStatus(jobId, newStatus, job)
    if (['Applied', 'Rejected', 'Selected'].includes(newStatus)) {
      setToast({ message: `Status updated: ${newStatus}` })
    }
  }, [setStatus])

  return (
    <section className="jnt-page jnt-page--wide">
      <h1 className="jnt-page__headline">Dashboard</h1>

      {!hasPreferences && (
        <div className="jnt-banner">
          Set your preferences to activate intelligent matching.
        </div>
      )}

      <FilterBar
        keyword={keyword}
        onKeywordChange={setKeyword}
        location={location}
        onLocationChange={setLocation}
        mode={mode}
        onModeChange={setMode}
        experience={experience}
        onExperienceChange={setExperience}
        source={source}
        onSourceChange={setSource}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        sort={sort}
        onSortChange={setSort}
        locations={locations}
        showOnlyMatches={showOnlyMatches}
        onShowOnlyMatchesChange={setShowOnlyMatches}
        hasPreferences={hasPreferences}
      />

      <div className="jnt-grid">
        {filteredAndSorted.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={isSaved(job.id)}
            matchScore={job.matchScore}
            status={getStatus(job.id)}
            onStatusChange={handleStatusChange}
            onView={setModalJob}
            onSave={save}
            onUnsave={unsave}
            onApply={handleApply}
          />
        ))}
      </div>

      {filteredAndSorted.length === 0 && (
        <div className="kn-empty jnt-empty">
          <p className="kn-empty__message">
            No roles match your criteria. Adjust filters or lower threshold.
          </p>
        </div>
      )}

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
