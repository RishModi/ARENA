import './App.css'
import { Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Events from './pages/events'
import MatchDetails from './pages/MatchDetails'
import Stadium from './pages/Stadium'

function App() {
  const location = useLocation()

  // Hide navbar on the 3D stadium page
  const isStadiumPage = /^\/match\/[^/]+\/stadium\/?$/.test(
    location.pathname
  )

  return (
    <div className="app">

      {!isStadiumPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/match/:id" element={<MatchDetails />} />
        <Route path="/match/:id/stadium" element={<Stadium />} />
      </Routes>

    </div>
  )
}

export default App