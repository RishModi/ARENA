import { useLocation, useNavigate, useParams } from 'react-router-dom'
import './BookingConfirmation.css'

import {
  Check,
  ArrowLeft,
  Ticket,
  MapPin,
  Armchair,
  Download,
  Home,
  ShieldCheck,
} from 'lucide-react'

import './BookingConfirmation.css'

function BookingConfirmation() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const booking = location.state

  if (!booking?.match || !booking?.stand || !booking?.tier || !booking?.seat) {
    return (
      <main className="confirmation-page">
        <h1>Booking details unavailable</h1>
        <p>Please complete your seat selection first.</p>

        <button onClick={() => navigate(`/match/${id}`)}>
          Return to Match
        </button>
      </main>
    )
  }

  const { match, category, stand, tier, seat } = booking

  const bookingId = booking.bookingId || `ARN${Date.now().toString().slice(-9)}`

  const handleDownload = () => {
    window.print()
  }

  return (
    <main className="confirmation-page">

      {/* SUCCESS HEADER */}

      <section className="confirmation-success">

        <div className="confirmation-success-icon">
          <Check size={32} />
        </div>

        <span>ARENA BOOKING EXPERIENCE</span>

        <h1>Your Ticket Awaits.</h1>

        <p>
          Your demo booking confirmation has been generated successfully.
        </p>

        <div className="confirmation-status">
          <ShieldCheck size={16} />
          DEMO BOOKING CONFIRMATION
        </div>

      </section>


      {/* DIGITAL TICKET */}

      <section className="digital-ticket">

        {/* TICKET TOP */}

        <div className="digital-ticket-top">

          <div className="ticket-brand">
            <Ticket size={23} />
            <span>ARENA</span>
          </div>

          <span className="ticket-type">
            DIGITAL TICKET
          </span>

        </div>


        {/* MATCH DETAILS */}

        <div className="ticket-match">

          <span className="ticket-eyebrow">
            YOUR MATCH
          </span>

          <h2>
            {match.teamNames[0]}
            <span> VS </span>
            {match.teamNames[1]}
          </h2>

          <p>{category?.name || 'Stadium Ticket'}</p>

        </div>


        {/* TICKET DIVIDER */}

        <div className="ticket-divider">
          <span />
          <span />
        </div>


        {/* SEAT INFORMATION */}

        <div className="ticket-details">

          <div>
            <span>STAND</span>
            <strong>{stand.name}</strong>
          </div>

          <div>
            <span>TIER</span>
            <strong>{tier.name}</strong>
          </div>

          <div>
            <span>ROW</span>
            <strong>
              {String(seat.row).padStart(2, '0')}
            </strong>
          </div>

          <div>
            <span>SEAT</span>
            <strong>
              {String(seat.seat).padStart(3, '0')}
            </strong>
          </div>

        </div>


        {/* VENUE */}

        <div className="ticket-venue">
          <MapPin size={17} />
          <span>{stand.name} · ARENA STADIUM</span>
        </div>


        {/* QR SECTION */}

        <div className="ticket-qr-section">

          <div className="ticket-qr-placeholder">
            <div className="qr-pattern" />
          </div>

          <div className="ticket-qr-info">
            <span>BOOKING REFERENCE</span>
            <strong>{bookingId}</strong>
            <p>Demo QR visual — not valid for entry.</p>
          </div>

        </div>


        {/* TICKET FOOTER */}

        <div className="ticket-footer">

          <span>KNOW YOUR SEAT. SEE YOUR VIEW.</span>

          <span>ARENA © 2026</span>

        </div>

      </section>


      {/* ACTIONS */}

      <section className="confirmation-actions">

        <button
          className="confirmation-download-btn"
          onClick={handleDownload}
        >
          <Download size={18} />
          Download Ticket
        </button>

        <button
          className="confirmation-home-btn"
          onClick={() => navigate('/')}
        >
          <Home size={18} />
          Back to ARENA
        </button>

      </section>


      <button
        className="confirmation-back-btn"
        onClick={() => navigate(`/booking/${id}`, {
          state: booking,
        })}
      >
        <ArrowLeft size={16} />
        Back to Booking Summary
      </button>

    </main>
  )
}

export default BookingConfirmation