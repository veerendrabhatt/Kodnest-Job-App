import { useState, useCallback, useEffect } from 'react'

const STATUS_KEY = 'jobTrackerStatus'
const HISTORY_KEY = 'jobTrackerStatusHistory'
const HISTORY_MAX = 50

const DEFAULT_STATUS = 'Not Applied'

function loadStatus() {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null ? parsed : {}
  } catch {
    return {}
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function persistStatus(obj) {
  localStorage.setItem(STATUS_KEY, JSON.stringify(obj))
}

function persistHistory(arr) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(-HISTORY_MAX)))
}

export function useJobStatus() {
  const [statusMap, setStatusMap] = useState(loadStatus)
  const [history, setHistory] = useState(loadHistory)

  const getStatus = useCallback(
    (jobId) => {
      const s = statusMap[jobId]
      return s && ['Not Applied', 'Applied', 'Rejected', 'Selected'].includes(s)
        ? s
        : DEFAULT_STATUS
    },
    [statusMap]
  )

  const setStatus = useCallback((jobId, status, job) => {
    const nextMap = { ...loadStatus(), [jobId]: status }
    persistStatus(nextMap)
    setStatusMap(nextMap)

    if (status !== 'Not Applied' && job) {
      const entry = {
        jobId,
        jobTitle: job.title,
        company: job.company,
        status,
        changedAt: new Date().toISOString(),
      }
      const nextHistory = [...loadHistory(), entry].slice(-HISTORY_MAX)
      persistHistory(nextHistory)
      setHistory(nextHistory)
    }
  }, [])

  useEffect(() => {
    const handleStorage = () => {
      setStatusMap(loadStatus())
      setHistory(loadHistory())
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return { getStatus, setStatus, statusHistory: history }
}
