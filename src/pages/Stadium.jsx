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

    console.log('Selected Seat:', seat)
  }

  // ==========================================
  // RESET SELECTION
  // ==========================================

  const resetStandSelection = () => {
    setSelectedStand(null)
    setSelectedTier(null)
    setSelectedSeat(null)
  }

  const resetTierSelection = () => {
    setSelectedTier(null)
    setSelectedSeat(null)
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
            onSelectStand={handleStandSelection}
            onSelectTier={handleTierSelection}
            onSelectSeat={handleSeatSelection}
          />

        </div>


        {/* FLOATING TIER SELECTION PANEL */}

        {activeStand && (

          <section className="arena-tier-section arena-tier-floating-panel">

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