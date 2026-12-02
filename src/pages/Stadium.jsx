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
  Armchair,
  MapPin,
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
    name: 'Lower Tier',
    description: 'Closer to the action',
    icon: '01',
    color: '#78D1B6',
  },
  {
    id: 'middle',
    name: 'Middle Tier',
    description: 'Balanced stadium view',
    icon: '02',
    color: '#FF2800',
  },
  {
    id: 'upper',
    name: 'Upper Tier',
    description: 'Panoramic stadium view',
    icon: '03',
    color: '#0FFF50',
  },
  {
    id: 'vip',
    name: 'VIP Pavilion',
    description: 'Premium hospitality experience',
    icon: 'VIP',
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
  // INDIVIDUAL SEAT SELECTION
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
  // RESET SELECTION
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

        <button onClick={() => navigate(`/match/${id}`)}>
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
          className="stadium-back-btn"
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


        {/* FLOATING TIER SELECTION PANEL */}

        {activeStand && (

          <section
            className="arena-tier-section arena-tier-floating-panel"
            style={{
              background: 'rgba(12, 12, 16, 0.12)',
              backdropFilter: 'blur(3px)',
              WebkitBackdropFilter: 'blur(3px)',
            }}
          >
            <div className="arena-tier-heading">

              <div>
                <span className="section-eyebrow">
                  STEP 02 — SELECT YOUR TIER
                </span>

                <h2>Choose Your View.</h2>

                <p>
                  {activeStand.name}
                </p>
              </div>

              {activeTier && (
                <button
                  className="stadium-reset-btn"
                  onClick={resetTierSelection}
                >
                  <RotateCcw size={15} />
                  Change Tier
                </button>
              )}

            </div>


            <div className="arena-tier-grid">

              {TIERS.map((tier) => {

                const isSelected = selectedTier === tier.id

                return (
                  <button
                    key={tier.id}
                    className={`arena-tier-card ${
                      isSelected ? 'active' : ''
                    } ${tier.premium ? 'premium' : ''}`}

                    style={{
                      '--tier-color': tier.color,
                    }}

                    onClick={() => handleTierSelection(tier.id)}
                  >

                    <div className="arena-tier-card-top">

                      <span className="arena-tier-number">
                        {tier.icon}
                      </span>

                      {tier.premium && (
                        <Crown size={19} />
                      )}

                      {isSelected && (
                        <span className="arena-tier-check">
                          <Check size={15} />
                        </span>
                      )}

                    </div>

                    <div className="arena-tier-card-content">

                      <h3>{tier.name}</h3>

                      <p>{tier.description}</p>

                    </div>

                    <div className="arena-tier-card-footer">

                      <span>
                        {isSelected ? 'SELECTED' : 'EXPLORE TIER'}
                      </span>

                      <ChevronRight size={17} />

                    </div>

                  </button>
                )
              })}

            </div>

          </section>

        )}


        {/* ======================================
            SELECTED SEAT INFORMATION PANEL
        ====================================== */}

        {selectedSeat && activeStand && activeTier && (

          <section
            className="arena-seat-panel"
            style={{
              position: 'absolute',
              left: '24px',
              top: '24px',
              zIndex: 20,
              width: '270px',
              padding: '17px',
              borderRadius: '16px',
              background: 'rgba(12, 12, 16, 0.12)',
              backdropFilter: 'blur(3px)',
              WebkitBackdropFilter: 'blur(3px)',
              border: '1px solid rgba(201, 169, 110, 0.3)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
              color: '#f5f0e8',
            }}
          >

            {/* PANEL HEADER */}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >

              <div>
                <span
                  className="section-eyebrow"
                  style={{ color: '#c9a96e' }}
                >
                  STEP 03 — YOUR SEAT
                </span>

                <h2
                  style={{
                    fontSize: '18px',
                    marginTop: '7px',
                    marginBottom: 0,
                  }}
                >
                  Seat Selected.
                </h2>
              </div>

              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '12px',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'rgba(128, 0, 32, 0.2)',
                  border: '1px solid rgba(128, 0, 32, 0.7)',
                  color: '#e7a0ad',
                }}
              >
                <Armchair size={20} />
              </div>

            </div>


            {/* MATCH DETAILS */}

            <div
              style={{
                padding: '13px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.045)',
                marginBottom: '18px',
              }}
            >

              <span
                style={{
                  fontSize: '10px',
                  letterSpacing: '1.5px',
                  color: '#a49b8e',
                }}
              >
                MATCH
              </span>

              <p
                style={{
                  margin: '6px 0 0',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                {match.teamNames[0]} vs {match.teamNames[1]}
              </p>

            </div>


            {/* SEAT DETAILS */}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                marginBottom: '15px',
              }}
            >
              <MapPin size={17} color="#c9a96e" />

              <span style={{ fontSize: '13px', color: '#c9a96e' }}>
                {activeStand.name}
              </span>
            </div>


            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                marginBottom: '18px',
              }}
            >

              <div
                style={{
                  padding: '13px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.045)',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    color: '#a49b8e',
                    letterSpacing: '1px',
                  }}
                >
                  TIER
                </span>

                <h3
                  style={{
                    fontSize: '15px',
                    margin: '7px 0 0',
                  }}
                >
                  {activeTier.name}
                </h3>
              </div>


              <div
                style={{
                  padding: '13px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.045)',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    color: '#a49b8e',
                    letterSpacing: '1px',
                  }}
                >
                  ROW
                </span>

                <h3
                  style={{
                    fontSize: '15px',
                    margin: '7px 0 0',
                  }}
                >
                  {String(selectedSeat.row).padStart(2, '0')}
                </h3>
              </div>


              <div
                style={{
                  gridColumn: '1 / -1',
                  padding: '15px',
                  borderRadius: '12px',
                  background: 'rgba(128, 0, 32, 0.12)',
                  border: '1px solid rgba(128, 0, 32, 0.4)',
                }}
              >

                <span
                  style={{
                    fontSize: '10px',
                    color: '#d7a1ac',
                    letterSpacing: '1.5px',
                  }}
                >
                  SEAT NUMBER
                </span>

                <h2
                  style={{
                    fontSize: '22px',
                    margin: '5px 0 0',
                    color: '#e7a0ad',
                  }}
                >
                  {String(selectedSeat.seat).padStart(3, '0')}
                </h2>

              </div>

            </div>


            {/* SELECTION STATUS */}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                color: '#9bd5b2',
                marginBottom: '18px',
              }}
            >
              <Check size={15} />
              Your seat is selected
            </div>

            <button
              onClick={handleEnterSeatView}
              style={{
                width: '100%',
                padding: '11px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #d5b77c, #a98952)',
                border: 'none',
                color: '#17130d',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 700,
                marginBottom: '10px',
              }}
            >
              <Sparkles
                size={15}
                style={{
                  verticalAlign: 'middle',
                  marginRight: '8px',
                }}
              />
              Preview 360° Seat View
            </button>


            {/* CHANGE SEAT */}



            <button
              onClick={resetSeatSelection}
              style={{
                width: '100%',
                padding: '9px',
                borderRadius: '10px',
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#e5dfd5',
                cursor: 'pointer',
                fontSize: '13px',
                marginBottom: '10px',
              }}
            >
              <RotateCcw
                size={14}
                style={{
                  verticalAlign: 'middle',
                  marginRight: '8px',
                }}
              />
              Change Seat
            </button>


            {/* CONTINUE TO BOOKING */}

            <button
              onClick={handleContinueToBooking}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #d5b77c, #a98952)',
                border: 'none',
                color: '#17130d',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '0.4px',
              }}
            >
              Continue to Booking
              <ChevronRight
                size={16}
                style={{
                  verticalAlign: 'middle',
                  marginLeft: '8px',
                }}
              />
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