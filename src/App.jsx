import './App.css'
import { Routes, Route, useLocation } from 'react-router-dom'

import BookingConfirmation from './pages/BookingConfirmation'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Events from './pages/events'
import MatchDetails from './pages/MatchDetails'
import Stadium from './pages/Stadium'
import Booking from './pages/Booking'

function App() {
  const location = useLocation()

  // Hide navbar on the 3D stadium page
  const hideNavbar =
    /^\/match\/[^/]+\/stadium\/?$/.test(location.pathname) ||
    /^\/booking\/[^/]+\/?$/.test(location.pathname) ||
    /^\/booking\/[^/]+\/confirmation\/?$/.test(location.pathname)

  return (
    <div className="app">

      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/match/:id" element={<MatchDetails />} />
        <Route path="/match/:id/stadium" element={<Stadium />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/booking/:id/confirmation" element={<BookingConfirmation />} />
      </Routes>

    </div>
  )
}

export default App