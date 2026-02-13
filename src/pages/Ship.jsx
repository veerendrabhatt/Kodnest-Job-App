import { Link } from 'react-router-dom'
import { useTestChecklist } from '../hooks/useTestChecklist'

export default function Ship() {
  const { allPassed } = useTestChecklist()

  if (!allPassed) {
    return (
      <section className="jnt-page jnt-page--wide">
        <h1 className="jnt-page__headline">Ship</h1>
        <div className="jnt-ship-lock">
          <p className="jnt-ship-lock__message">
            Complete all test checklist items before shipping.
          </p>
          <Link to="/jt/07-test" className="kn-btn kn-btn--primary">
            Go to Test Checklist
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="jnt-page jnt-page--wide">
      <h1 className="jnt-page__headline">Ship</h1>
      <p className="jnt-page__subtext">
        All tests passed. Ready to ship.
      </p>
    </section>
  )
}
