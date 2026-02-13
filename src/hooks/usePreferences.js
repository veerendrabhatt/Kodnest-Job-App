import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'jobTrackerPreferences'

const DEFAULTS = {
  roleKeywords: '',
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: '',
  skills: '',
  minMatchScore: 40,
}

function parseRoleKeywords(str) {
  if (!str || typeof str !== 'string') return []
  return str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function parseSkills(str) {
  if (!str || typeof str !== 'string') return []
  return str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return {
      roleKeywords: parsed.roleKeywords ?? DEFAULTS.roleKeywords,
      preferredLocations: Array.isArray(parsed.preferredLocations)
        ? parsed.preferredLocations
        : DEFAULTS.preferredLocations,
      preferredMode: Array.isArray(parsed.preferredMode)
        ? parsed.preferredMode
        : DEFAULTS.preferredMode,
      experienceLevel: parsed.experienceLevel ?? DEFAULTS.experienceLevel,
      skills: parsed.skills ?? DEFAULTS.skills,
      minMatchScore:
        typeof parsed.minMatchScore === 'number'
          ? Math.min(100, Math.max(0, parsed.minMatchScore))
          : DEFAULTS.minMatchScore,
    }
  } catch {
    return null
  }
}

function save(prefs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
}

export function usePreferences() {
  const [prefs, setPrefs] = useState(load)

  const update = useCallback((updates) => {
    setPrefs((prev) => {
      const next = { ...(prev ?? DEFAULTS), ...updates }
      save(next)
      return next
    })
  }, [])

  const hasPreferences = prefs !== null

  const getRoleKeywords = useCallback(
    () => parseRoleKeywords(prefs?.roleKeywords ?? ''),
    [prefs?.roleKeywords]
  )

  const getSkills = useCallback(
    () => parseSkills(prefs?.skills ?? ''),
    [prefs?.skills]
  )

  useEffect(() => {
    const handleStorage = () => setPrefs(load())
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return {
    preferences: prefs ?? DEFAULTS,
    update,
    hasPreferences,
    getRoleKeywords,
    getSkills,
  }
}
