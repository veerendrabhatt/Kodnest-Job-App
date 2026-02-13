/**
 * Match Score Engine — Deterministic scoring rules
 * Cap at 100.
 */

export function computeMatchScore(job, preferences) {
  if (!preferences) return 0

  let score = 0

  const roleKeywords = (preferences.roleKeywords || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)

  const userSkills = (preferences.skills || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)

  const prefLocations = Array.isArray(preferences.preferredLocations)
    ? preferences.preferredLocations
    : []
  const prefModes = Array.isArray(preferences.preferredMode)
    ? preferences.preferredMode.map((m) => String(m).toLowerCase())
    : []
  const expLevel = String(preferences.experienceLevel || '').trim()

  // +25 if any roleKeyword appears in job.title (case-insensitive)
  if (roleKeywords.length > 0 && job.title) {
    const titleLower = String(job.title).toLowerCase()
    const match = roleKeywords.some((kw) => titleLower.includes(kw))
    if (match) score += 25
  }

  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0 && job.description) {
    const descLower = String(job.description).toLowerCase()
    const match = roleKeywords.some((kw) => descLower.includes(kw))
    if (match) score += 15
  }

  // +15 if job.location matches preferredLocations
  if (prefLocations.length > 0 && job.location) {
    const match = prefLocations.some(
      (loc) => String(loc).toLowerCase() === String(job.location).toLowerCase()
    )
    if (match) score += 15
  }

  // +10 if job.mode matches preferredMode
  if (prefModes.length > 0 && job.mode) {
    const modeLower = String(job.mode).toLowerCase()
    const match = prefModes.includes(modeLower)
    if (match) score += 10
  }

  // +10 if job.experience matches experienceLevel
  if (expLevel && job.experience) {
    const match =
      String(job.experience).toLowerCase() === expLevel.toLowerCase()
    if (match) score += 10
  }

  // +15 if overlap between job.skills and user.skills (any match)
  if (userSkills.length > 0 && Array.isArray(job.skills)) {
    const jobSkillsLower = job.skills.map((s) => String(s).toLowerCase())
    const match = userSkills.some((us) =>
      jobSkillsLower.some((js) => js.includes(us) || us.includes(js))
    )
    if (match) score += 15
  }

  // +5 if postedDaysAgo <= 2
  if (typeof job.postedDaysAgo === 'number' && job.postedDaysAgo <= 2) {
    score += 5
  }

  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5
  }

  return Math.min(100, score)
}

export function getScoreBadgeClass(score) {
  if (score >= 80) return 'jnt-score--high'
  if (score >= 60) return 'jnt-score--medium'
  if (score >= 40) return 'jnt-score--neutral'
  return 'jnt-score--low'
}
