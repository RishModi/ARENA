import React from 'react'

const COLORS = {
  burgundy: '#542638',
  burgundyDark: '#321923',
  burgundyLight: '#754354',
  gold: '#D9B779',
  champagne: '#E9CC91',
  cream: '#E7D7BD',
  beige: '#C9B69A',
  muted: '#A99A86',
}

// ==========================================
// REUSABLE BUTTON
// ==========================================

function ActionButton({
  children,
  onClick,
  disabled = false,
  secondary = false,
  compact = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: compact ? '10px 13px' : '12px 18px',
        minHeight: compact ? 38 : 42,
        borderRadius: '8px',
        border: secondary
          ? '1px solid rgba(217,183,121,0.45)'
          : '1px solid rgba(233,204,145,0.8)',
        background: disabled
          ? 'rgba(100,100,100,0.2)'
          : secondary
            ? 'rgba(50,25,35,0.65)'
            : 'linear-gradient(135deg,#754354,#542638)',
        color: disabled ? '#777' : COLORS.champagne,
        fontSize: compact ? '10px' : '11px',
        fontWeight: 700,
        letterSpacing: compact ? '1px' : '1.3px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        backdropFilter: 'blur(15px)',
        transition: 'all 0.25s ease',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </button>
  )
}

// ==========================================
// QUANTITY SELECTOR
// ==========================================

function QuantitySelector({
  quantity,
  onChange,
  maxTickets = 8,
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        marginTop: '14px',
      }}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
        style={quantityButtonStyle}
      >
        −
      </button>

      <div
        style={{
          minWidth: '30px',
          textAlign: 'center',
          color: COLORS.cream,
          fontSize: '24px',
          fontWeight: 600,
        }}
      >
        {quantity}
      </div>

      <button
        type="button"
        onClick={() =>
          onChange(Math.min(maxTickets, quantity + 1))
        }
        disabled={quantity >= maxTickets}
        style={quantityButtonStyle}
      >
        +
      </button>
    </div>
  )
}

const quantityButtonStyle = {
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  border: '1px solid rgba(217,183,121,0.6)',
  background: 'rgba(217,183,121,0.08)',
  color: COLORS.champagne,
  fontSize: '21px',
  cursor: 'pointer',
}

// ==========================================
// GLASS PANEL
// ==========================================

function GlassPanel({ children, style = {} }) {
  return (
    <div
      style={{
        background:
          'linear-gradient(145deg,rgba(50,25,35,0.88),rgba(35,27,32,0.82))',
        border: '1px solid rgba(217,183,121,0.25)',
        borderRadius: '13px',
        padding: '17px',
        color: COLORS.cream,
        backdropFilter: 'blur(20px)',
        boxShadow: '0 12px 38px rgba(0,0,0,0.28)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

// ==========================================
// MOVIE INFORMATION
// ==========================================

function MovieInformation({ movie, compact = false }) {
  if (!movie) return null

  return (
    <div
      style={{
        display: 'flex',
        gap: compact ? '10px' : '13px',
        alignItems: 'center',
        marginTop: compact ? '12px' : '16px',
      }}
    >
      {movie.poster && (
        <img
          src={movie.poster}
          alt={movie.title}
          style={{
            width: compact ? '48px' : '62px',
            height: compact ? '66px' : '86px',
            objectFit: 'cover',
            borderRadius: '6px',
            border: '1px solid rgba(217,183,121,0.4)',
            flexShrink: 0,
          }}
        />
      )}

      <div style={{ minWidth: 0 }}>
        <div
          style={{
            color: COLORS.champagne,
            fontSize: compact ? '14px' : '16px',
            fontWeight: 700,
            marginBottom: '4px',
            lineHeight: 1.35,
          }}
        >
          {movie.title || 'Selected Movie'}
        </div>

        {movie.language && (
          <div style={smallTextStyle}>
            {movie.language}
          </div>
        )}

        {movie.duration && (
          <div style={smallTextStyle}>
            {movie.duration}
          </div>
        )}
      </div>
    </div>
  )
}

// ==========================================
// TICKET QUANTITY PANEL
// ==========================================

function TicketQuantityPanel({
  movie,
  quantity,
  onQuantityChange,
  onContinue,
  onBack,
  maxTickets,
}) {
  return (
    <GlassPanel style={{ width: '310px', maxWidth: '100%' }}>
      <div style={eyebrowStyle}>
        YOUR CINEMA EXPERIENCE
      </div>

      <h2 style={headingStyle}>
        Select Tickets
      </h2>

      <MovieInformation movie={movie} compact />

      <div style={dividerStyle} />

      <div style={smallTextStyle}>
        HOW MANY SEATS?
      </div>

      <QuantitySelector
        quantity={quantity}
        onChange={onQuantityChange}
        maxTickets={maxTickets}
      />

      <div
        style={{
          color: COLORS.muted,
          fontSize: '10px',
          marginTop: '8px',
        }}
      >
        Maximum {maxTickets} tickets per booking.
      </div>

      <div style={actionRowStyle}>
        <ActionButton secondary compact onClick={onBack}>
          BACK
        </ActionButton>

        <ActionButton compact onClick={onContinue}>
          CHOOSE SEATS →
        </ActionButton>
      </div>
    </GlassPanel>
  )
}

// ==========================================
// SEAT SELECTION PANEL
// ==========================================

function SeatSelectionPanel({
  movie,
  selectedSeats = [],
  ticketCount = 1,
  pricePerSeat = 0,
  onContinue,
  onBack,
  onExploreSeat,
}) {
  const total = selectedSeats.length * pricePerSeat
  const complete = selectedSeats.length === ticketCount
  const hasSelection = selectedSeats.length > 0

  return (
    <GlassPanel
      style={{
        width: '292px',
        maxWidth: '100%',
        padding: '15px',
      }}
    >
      <div style={eyebrowStyle}>
        YOUR BOOKING
      </div>

      <h2
        style={{
          ...headingStyle,
          fontSize: '20px',
          marginTop: '6px',
        }}
      >
        Select Your Seats
      </h2>

      <MovieInformation movie={movie} compact />

      <div
        style={{
          ...dividerStyle,
          margin: '14px 0',
        }}
      />

      <div style={smallTextStyle}>
        SELECTED SEATS
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          marginTop: '9px',
          minHeight: '30px',
        }}
      >
        {hasSelection ? (
          selectedSeats.map((seat) => (
            <span
              key={seat}
              style={{
                padding: '6px 9px',
                borderRadius: '6px',
                background: 'rgba(217,183,121,0.14)',
                border: '1px solid rgba(217,183,121,0.4)',
                color: COLORS.champagne,
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              {seat}
            </span>
          ))
        ) : (
          <span style={smallTextStyle}>
            No seats selected yet
          </span>
        )}
      </div>

      <div
        style={{
          marginTop: '10px',
          color: COLORS.muted,
          fontSize: '11px',
        }}
      >
        {selectedSeats.length} of {ticketCount} seats selected
      </div>

      {/* 360 DEGREE SEAT PREVIEW */}

      {hasSelection && (
        <button
          type="button"
          onClick={() =>
            onExploreSeat?.(
              selectedSeats[selectedSeats.length - 1]
            )
          }
          style={{
            width: '100%',
            marginTop: '12px',
            padding: '11px',
            borderRadius: '8px',
            border: '1px solid rgba(233,204,145,0.65)',
            background:
              'linear-gradient(135deg,rgba(117,67,84,0.85),rgba(50,25,35,0.92))',
            color: COLORS.champagne,
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '0.8px',
            cursor: 'pointer',
            boxShadow:
              'inset 0 0 18px rgba(217,183,121,0.06)',
          }}
        >
          EXPLORE FROM{' '}
          {selectedSeats[selectedSeats.length - 1]} · 360°
        </button>
      )}

      <div
        style={{
          ...dividerStyle,
          margin: '14px 0 12px',
        }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={smallTextStyle}>
          TOTAL AMOUNT
        </span>

        <span
          style={{
            color: COLORS.champagne,
            fontSize: '20px',
            fontWeight: 700,
          }}
        >
          ₹{total.toLocaleString('en-IN')}
        </span>
      </div>

      <div
        style={{
          ...actionRowStyle,
          marginTop: '15px',
        }}
      >
        <ActionButton secondary compact onClick={onBack}>
          BACK
        </ActionButton>

        <ActionButton
          compact
          disabled={!complete}
          onClick={onContinue}
        >
          CONTINUE →
        </ActionButton>
      </div>
    </GlassPanel>
  )
}

// ==========================================
// SHARED STYLES
// ==========================================

const eyebrowStyle = {
  color: COLORS.gold,
  fontSize: '9px',
  fontWeight: 700,
  letterSpacing: '2px',
}

const headingStyle = {
  color: COLORS.cream,
  fontSize: '22px',
  fontWeight: 600,
  margin: '7px 0 0',
  fontFamily: 'inherit',
  lineHeight: 1.2,
}

const smallTextStyle = {
  color: COLORS.muted,
  fontSize: '10px',
  letterSpacing: '1px',
  lineHeight: 1.65,
}

const dividerStyle = {
  height: '1px',
  background: 'rgba(217,183,121,0.2)',
  margin: '15px 0',
}

const actionRowStyle = {
  display: 'flex',
  gap: '8px',
  marginTop: '18px',
}

// ==========================================
// MAIN CINEMA CONTROLS
// ==========================================

export default function CinemaControls({
  mode = 'quantity',
  movie = null,
  quantity = 2,
  onQuantityChange,
  selectedSeats = [],
  ticketCount = 2,
  pricePerSeat = 0,
  maxTickets = 8,
  onContinue,
  onBack,
  onExploreSeat,
  visible = true,
}) {
  if (!visible) return null

  return (
    <div
      style={{
        position: 'absolute',
        right: '22px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 20,
        width: mode === 'seats' ? '310px' : '325px',
        maxWidth: 'calc(100vw - 28px)',
        maxHeight: 'calc(100vh - 40px)',
        overflowY: 'auto',
        pointerEvents: 'auto',
      }}
    >
      {mode === 'quantity' && (
        <TicketQuantityPanel
          movie={movie}
          quantity={quantity}
          onQuantityChange={onQuantityChange}
          onContinue={onContinue}
          onBack={onBack}
          maxTickets={maxTickets}
        />
      )}

      {mode === 'seats' && (
        <SeatSelectionPanel
          movie={movie}
          selectedSeats={selectedSeats}
          ticketCount={ticketCount}
          pricePerSeat={pricePerSeat}
          onContinue={onContinue}
          onBack={onBack}
          onExploreSeat={onExploreSeat}
        />
      )}
    </div>
  )
}