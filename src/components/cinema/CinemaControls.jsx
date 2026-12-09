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
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '13px 24px',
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

        fontSize: '12px',
        fontWeight: 700,
        letterSpacing: '1.5px',

        cursor: disabled ? 'not-allowed' : 'pointer',

        backdropFilter: 'blur(15px)',

        transition: 'all 0.25s ease',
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
        gap: '22px',
        marginTop: '22px',
      }}
    >
      <button
        onClick={() => onChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
        style={quantityButtonStyle}
      >
        −
      </button>

      <div
        style={{
          minWidth: '35px',
          textAlign: 'center',
          color: COLORS.cream,
          fontSize: '27px',
          fontWeight: 600,
        }}
      >
        {quantity}
      </div>

      <button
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
  width: '42px',
  height: '42px',
  borderRadius: '50%',
  border: '1px solid rgba(217,183,121,0.6)',
  background: 'rgba(217,183,121,0.08)',
  color: COLORS.champagne,
  fontSize: '23px',
  cursor: 'pointer',
}

// ==========================================
// GLASS PANEL
// ==========================================

function GlassPanel({ children, style = {} }) {
  return (
    <div
      style={{
        background: 'linear-gradient(145deg,rgba(50,25,35,0.94),rgba(35,27,32,0.88))',
        border: '1px solid rgba(217,183,121,0.25)',
        borderRadius: '15px',
        padding: '25px',
        color: COLORS.cream,
        backdropFilter: 'blur(22px)',
        boxShadow: '0 15px 50px rgba(0,0,0,0.3)',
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

function MovieInformation({ movie }) {
  if (!movie) return null

  return (
    <div
      style={{
        display: 'flex',
        gap: '15px',
        alignItems: 'center',
        marginTop: '20px',
      }}
    >
      {movie.poster && (
        <img
          src={movie.poster}
          alt={movie.title}
          style={{
            width: '75px',
            height: '105px',
            objectFit: 'cover',
            borderRadius: '7px',
            border: '1px solid rgba(217,183,121,0.4)',
          }}
        />
      )}

      <div>
        <div
          style={{
            color: COLORS.champagne,
            fontSize: '17px',
            fontWeight: 700,
            marginBottom: '7px',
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
    <GlassPanel style={{ width: '340px', maxWidth: '100%' }}>
      <div style={eyebrowStyle}>
        YOUR CINEMA EXPERIENCE
      </div>

      <h2 style={headingStyle}>
        Select Tickets
      </h2>

      <MovieInformation movie={movie} />

      <div
        style={{
          height: '1px',
          background: 'rgba(217,183,121,0.2)',
          margin: '23px 0',
        }}
      />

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
          fontSize: '11px',
          marginTop: '12px',
        }}
      >
        Maximum {maxTickets} tickets per booking.
      </div>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginTop: '28px',
        }}
      >
        <ActionButton secondary onClick={onBack}>
          BACK
        </ActionButton>

        <ActionButton onClick={onContinue}>
          CHOOSE SEATS →
        </ActionButton>
      </div>
    </GlassPanel>
  )
}

// ==========================================
// SEAT SELECTION SUMMARY
// ==========================================

function SeatSelectionPanel({
  movie,
  selectedSeats = [],
  ticketCount = 1,
  pricePerSeat = 0,
  onContinue,
  onBack,
}) {
  const total = selectedSeats.length * pricePerSeat

  const complete = selectedSeats.length === ticketCount

  return (
    <GlassPanel style={{ width: '340px', maxWidth: '100%' }}>
      <div style={eyebrowStyle}>
        YOUR BOOKING
      </div>

      <h2 style={headingStyle}>
        Select Your Seats
      </h2>

      <MovieInformation movie={movie} />

      <div
        style={{
          height: '1px',
          background: 'rgba(217,183,121,0.2)',
          margin: '22px 0',
        }}
      />

      <div style={smallTextStyle}>
        SELECTED SEATS
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '13px',
          minHeight: '38px',
        }}
      >
        {selectedSeats.length > 0 ? (
          selectedSeats.map((seat) => (
            <span
              key={seat}
              style={{
                padding: '8px 12px',
                borderRadius: '6px',
                background: 'rgba(217,183,121,0.14)',
                border: '1px solid rgba(217,183,121,0.4)',
                color: COLORS.champagne,
                fontSize: '12px',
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
          marginTop: '20px',
          color: COLORS.muted,
          fontSize: '12px',
        }}
      >
        {selectedSeats.length} of {ticketCount} seats selected
      </div>

      <div
        style={{
          height: '1px',
          background: 'rgba(217,183,121,0.2)',
          margin: '20px 0',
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
            fontSize: '22px',
            fontWeight: 700,
          }}
        >
          ₹{total.toLocaleString('en-IN')}
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginTop: '25px',
        }}
      >
        <ActionButton secondary onClick={onBack}>
          BACK
        </ActionButton>

        <ActionButton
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
  fontSize: '10px',
  fontWeight: 700,
  letterSpacing: '2.5px',
}

const headingStyle = {
  color: COLORS.cream,
  fontSize: '25px',
  fontWeight: 600,
  margin: '10px 0 0',
  fontFamily: 'inherit',
}

const smallTextStyle = {
  color: COLORS.muted,
  fontSize: '11px',
  letterSpacing: '1.2px',
  lineHeight: 1.8,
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

  visible = true,
}) {
  if (!visible) return null

  return (
    <div
      style={{
        position: 'absolute',
        right: '35px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 20,
        width: '360px',
        maxWidth: 'calc(100vw - 30px)',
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
        />
      )}
    </div>
  )
}