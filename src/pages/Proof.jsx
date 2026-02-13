import { useCallback } from 'react'
import { useTestChecklist } from '../hooks/useTestChecklist'
import { useProofArtifacts } from '../hooks/useProofArtifacts'
import { usePreferences } from '../hooks/usePreferences'

const STEPS = [
  { id: '1', label: 'Design system & routes' },
  { id: '2', label: 'Job data & dashboard' },
  { id: '3', label: 'Preferences & match scoring' },
  { id: '4', label: 'Daily digest engine' },
  { id: '5', label: 'Status tracking' },
  { id: '6', label: 'Test checklist' },
  { id: '7', label: 'Proof & artifact collection' },
  { id: '8', label: 'Final submission' },
]

export default function Proof() {
  const { preferences, hasPreferences } = usePreferences()
  const { allPassed } = useTestChecklist()
  const { artifacts, update, allLinksProvided, isValidUrl, getValidationError } = useProofArtifacts()

  const shipped = allLinksProvided && allPassed

  const stepStatus = (stepId) => {
    if (stepId === '1' || stepId === '2') return 'Completed'
    if (stepId === '3') return hasPreferences ? 'Completed' : 'Pending'
    if (stepId === '4' || stepId === '5') return 'Completed'
    if (stepId === '6') return allPassed ? 'Completed' : 'Pending'
    if (stepId === '7') return allLinksProvided ? 'Completed' : 'Pending'
    if (stepId === '8') return shipped ? 'Completed' : 'Pending'
    return 'Pending'
  }

  const projectStatus = shipped ? 'Shipped' : (allLinksProvided || allPassed ? 'In Progress' : 'Not Started')

  const formatSubmission = useCallback(() => {
    return `------------------------------------------
Job Notification Tracker — Final Submission

Lovable Project:
${artifacts.lovable || '(not provided)'}

GitHub Repository:
${artifacts.github || '(not provided)'}

Live Deployment:
${artifacts.deployed || '(not provided)'}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
------------------------------------------`
  }, [artifacts])

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(formatSubmission())
    } catch {
      // fallback
    }
  }, [formatSubmission])

  return (
    <section className="jnt-page jnt-page--wide">
      <h1 className="jnt-page__headline">Project 1 — Job Notification Tracker</h1>

      <div className="jnt-proof-header">
        <span className={`jnt-proof-badge jnt-proof-badge--${projectStatus.toLowerCase().replace(/\s/g, '-')}`}>
          {projectStatus}
        </span>
      </div>

      {shipped && (
        <p className="jnt-proof-shipped">Project 1 Shipped Successfully.</p>
      )}

      <section className="jnt-proof-section">
        <h2 className="jnt-proof-section__title">A) Step Completion Summary</h2>
        <ul className="jnt-proof-steps">
          {STEPS.map((step) => (
            <li key={step.id} className="jnt-proof-step">
              <span className={`jnt-proof-step__status jnt-proof-step__status--${stepStatus(step.id).toLowerCase()}`}>
                {stepStatus(step.id)}
              </span>
              <span className="jnt-proof-step__label">{step.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="jnt-proof-section">
        <h2 className="jnt-proof-section__title">B) Artifact Collection</h2>
        <div className="jnt-proof-artifacts">
          <div className="jnt-proof-field">
            <label className="jnt-proof-field__label" htmlFor="lovable">
              Lovable Project Link
            </label>
            <input
              id="lovable"
              type="url"
              className="kn-input jnt-proof-field__input"
              placeholder="https://..."
              value={artifacts.lovable}
              onChange={(e) => update('lovable', e.target.value)}
            />
            {getValidationError('lovable') && (
              <span className="jnt-proof-field__error">{getValidationError('lovable')}</span>
            )}
          </div>
          <div className="jnt-proof-field">
            <label className="jnt-proof-field__label" htmlFor="github">
              GitHub Repository Link
            </label>
            <input
              id="github"
              type="url"
              className="kn-input jnt-proof-field__input"
              placeholder="https://github.com/..."
              value={artifacts.github}
              onChange={(e) => update('github', e.target.value)}
            />
            {getValidationError('github') && (
              <span className="jnt-proof-field__error">{getValidationError('github')}</span>
            )}
          </div>
          <div className="jnt-proof-field">
            <label className="jnt-proof-field__label" htmlFor="deployed">
              Deployed URL (Vercel or equivalent)
            </label>
            <input
              id="deployed"
              type="url"
              className="kn-input jnt-proof-field__input"
              placeholder="https://..."
              value={artifacts.deployed}
              onChange={(e) => update('deployed', e.target.value)}
            />
            {getValidationError('deployed') && (
              <span className="jnt-proof-field__error">{getValidationError('deployed')}</span>
            )}
          </div>
        </div>
      </section>

      <div className="jnt-proof-actions">
        <button
          type="button"
          className="kn-btn kn-btn--primary"
          onClick={handleCopy}
        >
          Copy Final Submission
        </button>
      </div>
    </section>
  )
}
