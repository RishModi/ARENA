import { useLocation, useNavigate, useParams } from 'react-router-dom'
import './Booking.css'
import {
  ArrowLeft,
  Ticket,
  MapPin,
  CalendarDays,
  Clock,
  Armchair,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'

function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const booking = location.state

  // Handle missing booking information
  if (!booking?.match || !booking?.stand || !booking?.tier || !booking?.seat) {
    return (
      <main className="booking-page">
        <h1>Booking session unavailable</h1>
        <p>Please select your seat again.</p>

        <button onClick={() => navigate(`/match/${id}`)}>
          Back to Match
        </button>
      </main>
    )
  }

  const { match, category, stand, tier, seat } = booking

  return (
    <main className="booking-page">

      {/* HEADER */}

      <header className="booking-header">

        <button
          className="booking-back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div>
          <span>ARENA EXPERIENCE</span>
          <h1>Review Your Booking.</h1>
        </div>

        <div className="booking-secure-badge">
          <ShieldCheck size={16} />
          Secure Booking
        </div>

      </header>


      {/* BOOKING CONTENT */}

      <section className="booking-layout">

        {/* LEFT — MATCH DETAILS */}

        <div className="booking-main-card">

          <span className="booking-eyebrow">
            YOUR EXPERIENCE
          </span>

          <h2>
            {match.teamNames[0]} vs {match.teamNames[1]}
          </h2>

          <p className="booking-category">
            {category?.name || 'Stadium Ticket'}
          </p>

          <div className="booking-divider" />

          <div className="booking-detail">
            <MapPin size={19} />
            <div>
              <span>STAND</span>
              <strong>{stand.name}</strong>
            </div>
          </div>

          <div className="booking-detail">
            <Ticket size={19} />
            <div>
              <span>SEATING TIER</span>
              <strong>{tier.name}</strong>
            </div>
          </div>

          <div className="booking-detail">
            <Armchair size={19} />
            <div>
              <span>SEAT NUMBER</span>
              <strong>
                {String(seat.seat).padStart(3, '0')}
              </strong>
            </div>
          </div>

          <div className="booking-detail">
            <CalendarDays size={19} />
            <div>
              <span>MATCH</span>
              <strong>
                {match.teamNames[0]} vs {match.teamNames[1]}
              </strong>
            </div>
          </div>

        </div>


        {/* RIGHT — PRICE SUMMARY */}

        <aside className="booking-summary-card">

          <span className="booking-eyebrow">
            BOOKING SUMMARY
          </span>

          <h2>Your Selection.</h2>

          <div className="booking-summary-row">
            <span>Ticket Category</span>
            <strong>{category?.name}</strong>
          </div>

          <div className="booking-summary-row">
            <span>Stand</span>
            <strong>{stand.name}</strong>
          </div>

          <div className="booking-summary-row">
            <span>Tier</span>
            <strong>{tier.name}</strong>
          </div>

          <div className="booking-summary-row">
            <span>Seat</span>
            <strong>
              {String(seat.seat).padStart(3, '0')}
            </strong>
          </div>

          <div className="booking-divider" />

          <div className="booking-total">
            <span>Starting Ticket Price</span>
            <h2>
              ₹{Number(category.price).toLocaleString('en-IN')}
            </h2>
          </div>

          <button
            className="booking-change-seat-btn"
            onClick={() => navigate(`/match/${id}/stadium`, {
                state: {
                category,
                },
            })}
            >
            <Armchair size={17} />
            Change Seat Selection
            </button>

            <button
                className="booking-confirm-btn"
                onClick={() =>
                    navigate(`/booking/${id}/confirmation`, {
                      state: {
                        ...booking,
                        bookingId: `ARN${Date.now().toString().slice(-9)}`,
                    },
                    })
                  }
                >
                Confirm Booking
                <ChevronRight size={18} />
            </button>

          <p className="booking-note">
            Your selected seat details are ready for confirmation.
          </p>

        </aside>

      </section>

    </main>
  )
}

export default Booking