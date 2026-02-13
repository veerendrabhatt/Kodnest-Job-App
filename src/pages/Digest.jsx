import { useState, useCallback, useEffect } from 'react'
import { usePreferences } from '../hooks/usePreferences'
import { useJobStatus } from '../hooks/useJobStatus'
import { getTodayKey, loadDigest, generateDigest, formatDigestPlainText } from '../utils/digest'
import { getScoreBadgeClass } from '../utils/matchScore'

export default function Digest() {
  const { preferences, hasPreferences } = usePreferences()
  const { statusHistory } = useJobStatus()
  const [digest, setDigest] = useState(null)
  const [copied, setCopied] = useState(false)

  const dateKey = getTodayKey()

  useEffect(() => {
    const existing = loadDigest(dateKey)
    if (existing) setDigest(existing)
  }, [dateKey])

  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const handleGenerate = useCallback(() => {
    if (!hasPreferences) return

    const existing = loadDigest(dateKey)
    if (existing) {
      setDigest(existing)
      return
    }

    const generated = generateDigest(preferences)
    setDigest(generated)
  }, [hasPreferences, preferences, dateKey])

  const handleCopy = useCallback(async () => {
    if (!digest || digest.jobs.length === 0) return

    const text = formatDigestPlainText(digest)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for older browsers
    }
  }, [digest])

  const handleEmailDraft = useCallback(() => {
    if (!digest || digest.jobs.length === 0) return

    const body = encodeURIComponent(formatDigestPlainText(digest))
    const subject = encodeURIComponent('My 9AM Job Digest')
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }, [digest])

  if (!hasPreferences) {
    return (
      <section className="jnt-page">
        <h1 className="jnt-page__headline">Digest</h1>
        <div className="kn-empty jnt-empty jnt-digest-block">
          <p className="kn-empty__message">
            Set preferences to generate a personalized digest.
          </p>
        </div>
      </section>
    )
  }

  const hasNoMatches =
    digest &&
    digest.jobs &&
    digest.jobs.length > 0 &&
    Math.max(...digest.jobs.map((j) => j.matchScore)) === 0
  const showEmptyDigest =
    digest && (!digest.jobs || digest.jobs.length === 0) || hasNoMatches
  const showDigestContent =
    digest && digest.jobs && digest.jobs.length > 0 && !hasNoMatches

  return (
    <section className="jnt-page jnt-page--wide">
      <h1 className="jnt-page__headline">Digest</h1>

      {!digest ? (
        <>
          <p className="jnt-page__subtext">
            Generate your personalized 9AM digest with top matches.
          </p>
          <button
            type="button"
            className="kn-btn kn-btn--primary jnt-digest__generate"
            onClick={handleGenerate}
          >
            Generate Today&apos;s 9AM Digest (Simulated)
          </button>
          <p className="jnt-digest__note">
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </>
      ) : showEmptyDigest ? (
        <div className="kn-empty jnt-empty">
          <p className="kn-empty__message">
            No matching roles today. Check again tomorrow.
          </p>
        </div>
      ) : showDigestContent ? (
        <div className="jnt-digest-card">
          <header className="jnt-digest-card__header">
            <h2 className="jnt-digest-card__title">
              Top 10 Jobs For You — 9AM Digest
            </h2>
            <p className="jnt-digest-card__date">{todayFormatted}</p>
          </header>

          <ul className="jnt-digest-card__list">
            {digest.jobs.map((job, i) => (
              <li key={job.id} className="jnt-digest-item">
                <div className="jnt-digest-item__main">
                  <h3 className="jnt-digest-item__title">{job.title}</h3>
                  <p className="jnt-digest-item__company">{job.company}</p>
                  <p className="jnt-digest-item__meta">
                    {job.location} · {job.experience} ·{' '}
                    <span
                      className={`jnt-score ${getScoreBadgeClass(job.matchScore)}`}
                    >
                      {job.matchScore}
                    </span>
                  </p>
                </div>
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kn-btn kn-btn--primary jnt-digest-item__apply"
                >
                  Apply
                </a>
              </li>
            ))}
          </ul>

          <footer className="jnt-digest-card__footer">
            This digest was generated based on your preferences.
          </footer>

          <div className="jnt-digest-card__actions">
            <button
              type="button"
              className="kn-btn kn-btn--secondary"
              onClick={handleCopy}
            >
              {copied ? 'Copied' : 'Copy Digest to Clipboard'}
            </button>
            <button
              type="button"
              className="kn-btn kn-btn--secondary"
              onClick={handleEmailDraft}
            >
              Create Email Draft
            </button>
          </div>

          <p className="jnt-digest__note">
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </div>
      ) : null}

      {statusHistory.length > 0 && (
        <section className="jnt-digest-updates">
          <h3 className="jnt-digest-updates__title">Recent Status Updates</h3>
          <ul className="jnt-digest-updates__list">
            {[...statusHistory].reverse().slice(0, 10).map((entry, i) => (
              <li key={`${entry.jobId}-${entry.changedAt}-${i}`} className="jnt-digest-updates__item">
                <span className="jnt-digest-updates__job">{entry.jobTitle}</span>
                <span className="jnt-digest-updates__company">{entry.company}</span>
                <span className={`jnt-digest-updates__status jnt-status--${entry.status.toLowerCase().replace(/\s/g, '-')}`}>
                  {entry.status}
                </span>
                <span className="jnt-digest-updates__date">
                  {new Date(entry.changedAt).toLocaleDateString('en-IN', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  )
}
