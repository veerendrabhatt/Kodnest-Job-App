import { useState, useCallback, useEffect } from 'react'

const STORAGE_KEY = 'jobTrackerProofArtifacts'

const URL_PATTERN = /^https?:\/\/.+\..+/

function isValidUrl(str) {
  if (!str || typeof str !== 'string') return false
  const trimmed = str.trim()
  return trimmed.length > 0 && URL_PATTERN.test(trimmed)
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { lovable: '', github: '', deployed: '' }
    const parsed = JSON.parse(raw)
    return {
      lovable: String(parsed.lovable ?? ''),
      github: String(parsed.github ?? ''),
      deployed: String(parsed.deployed ?? ''),
    }
  } catch {
    return { lovable: '', github: '', deployed: '' }
  }
}

function save(artifacts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(artifacts))
}

export function useProofArtifacts() {
  const [artifacts, setArtifacts] = useState(load)

  const update = useCallback((field, value) => {
    setArtifacts((prev) => {
      const next = { ...prev, [field]: value }
      save(next)
      return next
    })
  }, [])

  const allLinksProvided =
    isValidUrl(artifacts.lovable) &&
    isValidUrl(artifacts.github) &&
    isValidUrl(artifacts.deployed)

  const getValidationError = useCallback((field) => {
    const val = artifacts[field]
    if (!val || !val.trim()) return null
    return isValidUrl(val) ? null : 'Enter a valid URL'
  }, [artifacts])

  useEffect(() => {
    const handleStorage = () => setArtifacts(load())
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return {
    artifacts,
    update,
    allLinksProvided,
    isValidUrl,
    getValidationError,
  }
}
