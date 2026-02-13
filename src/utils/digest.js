/**
 * Daily Digest Engine — Top 10 jobs by matchScore desc, postedDaysAgo asc
 * Persists per day: jobTrackerDigest_{YYYY-MM-DD}
 */

import { JOBS } from '../data/jobs'
import { computeMatchScore } from './matchScore'

export function getTodayKey() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getDigestStorageKey(dateKey) {
  return `jobTrackerDigest_${dateKey}`
}

export function loadDigest(dateKey) {
  const key = getDigestStorageKey(dateKey)
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveDigest(dateKey, digest) {
  const key = getDigestStorageKey(dateKey)
  localStorage.setItem(key, JSON.stringify(digest))
}

export function generateDigest(preferences) {
  const dateKey = getTodayKey()
  const existing = loadDigest(dateKey)
  if (existing) return existing

  const jobsWithScores = JOBS.map((job) => ({
    ...job,
    matchScore: computeMatchScore(job, preferences),
  }))

  const sorted = [...jobsWithScores].sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore
    return a.postedDaysAgo - b.postedDaysAgo
  })

  const top10 = sorted.slice(0, 10)

  const digest = {
    dateKey,
    generatedAt: new Date().toISOString(),
    jobs: top10,
  }

  saveDigest(dateKey, digest)
  return digest
}

export function formatDigestPlainText(digest) {
  if (!digest || !digest.jobs || digest.jobs.length === 0) return ''

  const lines = [
    'Top 10 Jobs For You — 9AM Digest',
    '',
  ]

  digest.jobs.forEach((job, i) => {
    lines.push(`${i + 1}. ${job.title}`)
    lines.push(`   ${job.company}`)
    lines.push(`   ${job.location} · ${job.experience} · Match: ${job.matchScore}`)
    lines.push(`   Apply: ${job.applyUrl}`)
    lines.push('')
  })

  lines.push('This digest was generated based on your preferences.')

  return lines.join('\n')
}
