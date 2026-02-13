import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="jnt-landing">
      <h1 className="jnt-landing__headline">Stop Missing The Right Jobs.</h1>
      <p className="jnt-landing__subtext">
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Link to="/settings" className="kn-btn kn-btn--primary jnt-landing__cta">
        Start Tracking
      </Link>
    </section>
  )
}
