import { useEffect } from 'react'

export default function Toast({ message, onClose, duration = 2000 }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [onClose, duration])

  return (
    <div className="jnt-toast" role="status" aria-live="polite">
      {message}
    </div>
  )
}
