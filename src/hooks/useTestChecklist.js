import { useState, useCallback, useEffect } from 'react'

const STORAGE_KEY = 'jobTrackerTestChecklist'

const TEST_ITEMS = [
  { id: 'prefs', label: 'Preferences persist after refresh', tip: 'Set preferences in Settings, refresh page, confirm form is prefilled.' },
  { id: 'match', label: 'Match score calculates correctly', tip: 'Set role keywords in Settings, check Dashboard job cards show score badges.' },
  { id: 'toggle', label: '"Show only matches" toggle works', tip: 'Enable toggle on Dashboard, confirm only jobs above threshold appear.' },
  { id: 'save', label: 'Save job persists after refresh', tip: 'Save a job on Dashboard, go to Saved, refresh, confirm job still appears.' },
  { id: 'apply', label: 'Apply opens in new tab', tip: 'Click Apply on a job card, confirm new tab opens with apply URL.' },
  { id: 'status', label: 'Status update persists after refresh', tip: 'Change job status to Applied, refresh, confirm status is still Applied.' },
  { id: 'status-filter', label: 'Status filter works correctly', tip: 'Filter by Applied on Dashboard, confirm only Applied jobs appear.' },
  { id: 'digest-gen', label: 'Digest generates top 10 by score', tip: 'Generate digest, confirm 10 jobs sorted by match score.' },
  { id: 'digest-persist', label: 'Digest persists for the day', tip: 'Generate digest, refresh page, confirm digest still shows.' },
  { id: 'console', label: 'No console errors on main pages', tip: 'Open DevTools console, visit Dashboard, Settings, Saved, Digest, Proof.' },
]

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null ? parsed : {}
  } catch {
    return {}
  }
}

function save(checks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checks))
}

export function useTestChecklist() {
  const [checks, setChecks] = useState(load)

  const isChecked = useCallback(
    (id) => Boolean(checks[id]),
    [checks]
  )

  const toggle = useCallback((id) => {
    setChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      save(next)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setChecks({})
    save({})
  }, [])

  const passedCount = Object.keys(checks).filter((id) => checks[id]).length
  const allPassed = passedCount >= TEST_ITEMS.length

  useEffect(() => {
    const handleStorage = () => setChecks(load())
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return {
    items: TEST_ITEMS,
    isChecked,
    toggle,
    reset,
    passedCount,
    allPassed,
  }
}
