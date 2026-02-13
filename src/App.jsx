import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import Saved from './pages/Saved'
import Digest from './pages/Digest'
import Proof from './pages/Proof'
import Test from './pages/Test'
import Ship from './pages/Ship'

const navRoutes = [
  { path: '/dashboard', name: 'Dashboard' },
  { path: '/saved', name: 'Saved' },
  { path: '/digest', name: 'Digest' },
  { path: '/settings', name: 'Settings' },
  { path: '/proof', name: 'Proof' },
  { path: '/jt/07-test', name: 'Test' },
  { path: '/jt/08-ship', name: 'Ship' },
]

function App() {
  return (
    <div className="jnt-app">
      <Nav routes={navRoutes} />
      <main className="jnt-main">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/digest" element={<Digest />} />
          <Route path="/proof" element={<Proof />} />
          <Route path="/jt/07-test" element={<Test />} />
          <Route path="/jt/08-ship" element={<Ship />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
