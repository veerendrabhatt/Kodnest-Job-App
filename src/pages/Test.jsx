import { useTestChecklist } from '../hooks/useTestChecklist'

export default function Test() {
  const { items, isChecked, toggle, reset, passedCount, allPassed } = useTestChecklist()

  return (
    <section className="jnt-page jnt-page--wide">
      <h1 className="jnt-page__headline">Test Checklist</h1>
      <p className="jnt-page__subtext">
        Verify all features before shipping.
      </p>

      <div className="jnt-test-summary">
        <p className="jnt-test-summary__count">
          Tests Passed: {passedCount} / {items.length}
        </p>
        {!allPassed && (
          <p className="jnt-test-summary__warning">
            Resolve all issues before shipping.
          </p>
        )}
      </div>

      <div className="jnt-test-actions">
        <button
          type="button"
          className="kn-btn kn-btn--secondary jnt-test-reset"
          onClick={reset}
        >
          Reset Test Status
        </button>
      </div>

      <ul className="jnt-test-list">
        {items.map(({ id, label, tip }) => (
          <li key={id} className="jnt-test-item">
            <label className="jnt-test-checkbox">
              <input
                type="checkbox"
                checked={isChecked(id)}
                onChange={() => toggle(id)}
              />
              <span className="jnt-test-label">{label}</span>
            </label>
            {tip && (
              <span className="jnt-test-tooltip" title={tip}>
                How to test
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
