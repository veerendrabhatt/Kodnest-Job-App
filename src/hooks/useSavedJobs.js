import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'jnt-saved-jobs'

function getSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function persistSavedIds(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

export function useSavedJobs() {
  const [savedIds, setSavedIdsState] = useState(getSavedIds)

  const save = useCallback((id) => {
    const ids = getSavedIds()
    if (ids.includes(id)) return
    const next = [...ids, id]
    persistSavedIds(next)
    setSavedIdsState(next)
  }, [])

  const unsave = useCallback((id) => {
    const ids = getSavedIds().filter((x) => x !== id)
    persistSavedIds(ids)
    setSavedIdsState(ids)
  }, [])

  const isSaved = useCallback((id) => savedIds.includes(id), [savedIds])

  useEffect(() => {
    const handleStorage = () => setSavedIdsState(getSavedIds())
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return { savedIds, save, unsave, isSaved }
}
