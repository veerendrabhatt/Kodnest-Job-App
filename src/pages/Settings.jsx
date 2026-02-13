import { useCallback } from 'react'
import { usePreferences } from '../hooks/usePreferences'

const LOCATIONS = [
  'Bangalore', 'Chennai', 'Delhi', 'Faridabad', 'Gurgaon', 'Hyderabad',
  'Mumbai', 'Noida', 'Pune',
]

const MODES = [
  { id: 'remote', label: 'Remote', value: 'Remote' },
  { id: 'hybrid', label: 'Hybrid', value: 'Hybrid' },
  { id: 'onsite', label: 'Onsite', value: 'Onsite' },
]

const EXPERIENCE_LEVELS = ['', 'Fresher', '0-1', '1-3', '3-5']

export default function Settings() {
  const { preferences, update, hasPreferences } = usePreferences()

  const handleRoleKeywordsChange = useCallback(
    (e) => update({ roleKeywords: e.target.value }),
    [update]
  )

  const handleSkillsChange = useCallback(
    (e) => update({ skills: e.target.value }),
    [update]
  )

  const handleExperienceLevelChange = useCallback(
    (e) => update({ experienceLevel: e.target.value }),
    [update]
  )

  const handleMinMatchScoreChange = useCallback(
    (e) => update({ minMatchScore: Number(e.target.value) }),
    [update]
  )

  const handleLocationToggle = useCallback(
    (loc) => {
      const current = preferences.preferredLocations || []
      const next = current.includes(loc)
        ? current.filter((l) => l !== loc)
        : [...current, loc]
      update({ preferredLocations: next })
    },
    [preferences.preferredLocations, update]
  )

  const handleModeToggle = useCallback(
    (val) => {
      const current = preferences.preferredMode || []
      const next = current.includes(val)
        ? current.filter((m) => m !== val)
        : [...current, val]
      update({ preferredMode: next })
    },
    [preferences.preferredMode, update]
  )

  return (
    <section className="jnt-settings">
      <h1 className="jnt-settings__headline">Settings</h1>
      <p className="jnt-settings__subtext">
        Configure your job preferences. Saved to your device.
      </p>

      <div className="jnt-settings__form">
        <div className="jnt-settings__field">
          <label className="jnt-settings__label" htmlFor="role-keywords">
            Role keywords
          </label>
          <input
            id="role-keywords"
            type="text"
            className="kn-input"
            placeholder="e.g. Frontend, React, Product Manager"
            value={preferences.roleKeywords || ''}
            onChange={handleRoleKeywordsChange}
          />
        </div>

        <div className="jnt-settings__field">
          <label className="jnt-settings__label">Preferred locations</label>
          <div className="jnt-settings__multiselect">
            {LOCATIONS.map((loc) => (
              <label key={loc} className="jnt-checkbox jnt-settings__checkbox">
                <input
                  type="checkbox"
                  checked={(preferences.preferredLocations || []).includes(loc)}
                  onChange={() => handleLocationToggle(loc)}
                />
                {loc}
              </label>
            ))}
          </div>
        </div>

        <div className="jnt-settings__field">
          <label className="jnt-settings__label">Preferred mode</label>
          <div className="jnt-settings__checkboxes">
            {MODES.map(({ id, label, value }) => (
              <label key={id} className="jnt-checkbox jnt-settings__checkbox">
                <input
                  type="checkbox"
                  checked={(preferences.preferredMode || []).includes(value)}
                  onChange={() => handleModeToggle(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div className="jnt-settings__field">
          <label className="jnt-settings__label" htmlFor="experience">
            Experience level
          </label>
          <select
            id="experience"
            className="kn-input"
            value={preferences.experienceLevel || ''}
            onChange={handleExperienceLevelChange}
          >
            <option value="">Select…</option>
            {EXPERIENCE_LEVELS.filter(Boolean).map((exp) => (
              <option key={exp} value={exp}>{exp}</option>
            ))}
          </select>
        </div>

        <div className="jnt-settings__field">
          <label className="jnt-settings__label" htmlFor="skills">
            Skills
          </label>
          <input
            id="skills"
            type="text"
            className="kn-input"
            placeholder="e.g. React, Python, SQL"
            value={preferences.skills || ''}
            onChange={handleSkillsChange}
          />
        </div>

        <div className="jnt-settings__field">
          <label className="jnt-settings__label" htmlFor="min-match-score">
            Minimum match score: {preferences.minMatchScore ?? 40}
          </label>
          <input
            id="min-match-score"
            type="range"
            min="0"
            max="100"
            value={preferences.minMatchScore ?? 40}
            onChange={handleMinMatchScoreChange}
            className="jnt-settings__slider"
          />
        </div>
      </div>
    </section>
  )
}
