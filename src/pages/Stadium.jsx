import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

import {
  ArrowLeft,
  Ticket,
  Sparkles,
  RotateCcw,
  Check,
  Crown,
  ChevronRight,
} from 'lucide-react'

import matches from '../data/matches'
import StadiumScene from '../components/stadium/StadiumScene'
import { STANDS } from '../components/stadium/SeatingBowl'

// ==========================================
// TIER CONFIGURATION
// ==========================================

const TIERS = [
  {
    id: 'lower',
    name: 'Lower',
    color: '#78D1B6',
  },
  {
    id: 'middle',
    name: 'Middle',
    color: '#FF2800',
  },
  {
    id: 'upper',
    name: 'Upper',
    color: '#0FFF50',
  },
  {
    id: 'vip',
    name: 'VIP',
    color: '#F8B500',
    premium: true,
  },
]

// ==========================================
// STADIUM PAGE
// ==========================================

function Stadium() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const [selectedStand, setSelectedStand] = useState(null)
  const [selectedTier, setSelectedTier] = useState(null)
  const [selectedSeat, setSelectedSeat] = useState(null)
  const [seatView, setSeatView] = useState(false)
  const [tierRestored, setTierRestored] = useState(false)

  const match = matches.find(
    (item) => item.id === Number(id)
  )

  const category = location.state?.category

  const activeStand = STANDS.find(
    (stand) => stand.id === selectedStand
  )

  const activeTier = TIERS.find(
    (tier) => tier.id === selectedTier
  )

  // ==========================================
  // STAND SELECTION
  // ==========================================

  const handleStandSelection = (standId) => {
    setSelectedStand(standId)
    setSelectedTier(null)
    setSelectedSeat(null)
  }

  // ==========================================
  // TIER SELECTION
  // ==========================================

  const handleTierSelection = (tierId) => {
    if (!selectedStand) return

    setSelectedTier(tierId)
    setSelectedSeat(null)
  }

  // ==========================================
  // SEAT SELECTION
  // ==========================================

  const handleSeatSelection = (seat) => {
    if (!selectedStand || !selectedTier) return

    setSelectedSeat(seat)
    setSeatView(false)

    console.log('Selected Seat:', seat)
  }

  // ==========================================
  // 360° SEAT VIEW
  // ==========================================

  const handleEnterSeatView = () => {
    if (!selectedSeat) return

    setTierRestored(false)
    setSeatView(true)
  }

  // ==========================================
  // RESET FUNCTIONS
  // ==========================================

  const resetStandSelection = () => {
    setSelectedStand(null)
    setSelectedTier(null)
    setSelectedSeat(null)
    setSeatView(false)
  }

  const resetTierSelection = () => {
    setSelectedTier(null)
    setSelectedSeat(null)
    setSeatView(false)
  }

  const resetSeatSelection = () => {
    setSelectedSeat(null)
    setSeatView(false)
  }

  // ==========================================
  // CONTINUE TO BOOKING
  // ==========================================

  const handleContinueToBooking = () => {
    if (!selectedSeat || !activeStand || !activeTier) return

    navigate(`/booking/${id}`, {
      state: {
        match,
        category,
        stand: activeStand,
        tier: activeTier,
        seat: selectedSeat,
      },
    })
  }

  // ==========================================
  // INVALID EXPERIENCE
  // ==========================================

  if (!match || !category) {
    return (
      <main className="stadium-page">
        <h1>Stadium experience unavailable</h1>
        <p>Please select a ticket category first.</p>

        <button
          className="arena-action-btn arena-action-btn--secondary"
          onClick={() => navigate(`/match/${id}`)}
        >
          Back to Match
        </button>
      </main>
    )
  }

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <main className="stadium-page">

      {/* HEADER */}

      <header className="stadium-header">

        <button
          className="stadium-back-btn arena-action-btn arena-action-btn--back"
          onClick={() => navigate(`/match/${id}`)}
        >
          <ArrowLeft size={18} />
          Back to Match
        </button>

        <div className="stadium-title">
          <span className="section-eyebrow">
            ARENA 3D EXPERIENCE
          </span>

          <h1>Explore Your Stadium.</h1>

          <p>
            {match.teamNames[0]} vs {match.teamNames[1]}
          </p>
        </div>

        <div className="stadium-category-badge">
          <Ticket size={17} />
          {category.name}
        </div>

      </header>


      {/* 3D STADIUM VIEWER */}

      <section className="stadium-viewer">

        <div className="stadium-canvas">
          <StadiumScene
            selectedStand={selectedStand}
            selectedTier={selectedTier}
            selectedSeat={selectedSeat}
            seatView={seatView}
            tierRestored={tierRestored}
            onTierRestored={() => setTierRestored(true)}
            onSelectStand={handleStandSelection}
            onSelectTier={handleTierSelection}
            onSelectSeat={handleSeatSelection}
          />
        </div>


        {/* COMPACT TIER PANEL */}

        {activeStand && (

          <section className="arena-tier-section arena-tier-floating-panel arena-tier-compact">

            <div className="arena-tier-compact-header">

              <span className="section-eyebrow">
                SELECT TIER
              </span>

              {activeTier && (
                <button
                  className="arena-tier-change-btn"
                  onClick={resetTierSelection}
                  title="Change tier"
                >
                  <RotateCcw size={13} />
                  Change
                </button>
              )}

            </div>

            <div className="arena-tier-grid arena-tier-compact-grid">

              {TIERS.map((tier) => {

                const isSelected = selectedTier === tier.id

                return (
                  <button
                    key={tier.id}
                    className={`arena-tier-card arena-tier-compact-card ${
                      isSelected ? 'active' : ''
                    } ${tier.premium ? 'premium' : ''}`}

                    style={{
                      '--tier-color': tier.color,
                    }}

                    onClick={() => handleTierSelection(tier.id)}
                  >

                    <span className="arena-tier-compact-name">
                      {tier.premium && <Crown size={13} />}
                      {tier.name}
                    </span>

                    {isSelected && (
                      <Check
                        size={14}
                        className="arena-tier-compact-check"
                      />
                    )}

                  </button>
                )
              })}

            </div>

          </section>

        )}


        {/* COMPACT SELECTED SEAT PANEL */}

        {selectedSeat && activeStand && activeTier && (

          <section className="arena-seat-panel arena-seat-compact">

            {/* SEAT NUMBER */}

            <div className="arena-seat-compact-number">

              <span>YOUR SEAT</span>

              <h2>
                {String(selectedSeat.seat).padStart(3, '0')}
              </h2>

              <small>
                ROW {String(selectedSeat.row).padStart(2, '0')}
              </small>

            </div>


            {/* 360° PREVIEW */}

            <button
              onClick={handleEnterSeatView}
              className="arena-action-btn arena-action-btn--primary arena-action-btn--full"
            >
              <Sparkles size={15} />
              Preview 360°
            </button>


            {/* CHANGE SEAT */}

            <button
              onClick={resetSeatSelection}
              className="arena-action-btn arena-action-btn--secondary arena-action-btn--full"
            >
              <RotateCcw size={14} />
              Change Seat
            </button>


            {/* CONTINUE */}

            <button
              onClick={handleContinueToBooking}
              className="arena-action-btn arena-action-btn--primary arena-action-btn--full"
            >
              Continue to Booking
              <ChevronRight size={16} />
            </button>

          </section>

        )}


        <div className="stadium-viewer-label">
          <Sparkles size={16} />
          INTERACTIVE 3D VIEW
        </div>

      </section>


      {/* STAND SELECTION INFORMATION */}

      <section className="stadium-selection-info">

        <div>
          <span className="section-eyebrow">
            {activeStand
              ? 'SELECTED STAND'
              : 'STEP 01 — SELECT YOUR STAND'}
          </span>

          <h2>
            {activeStand
              ? activeStand.name
              : 'Choose Your Stand'}
          </h2>

          <p>
            {activeStand
              ? 'Your seating tier selector is now inside the stadium view.'
              : 'Select Sachin, Virat, Rohit or Kapil Stand in the 3D stadium.'}
          </p>
        </div>

        <div className="stadium-price">

          {activeStand ? (
            <button
              className="stadium-reset-btn"
              onClick={resetStandSelection}
            >
              <RotateCcw size={16} />
              Change Stand
            </button>
          ) : (
            <>
              <span>Starting from</span>

              <h2>
                ₹{category.price.toLocaleString('en-IN')}
              </h2>
            </>
          )}

        </div>

      </section>

    </main>
  )
}

export default Stadium