import { useNavigate } from 'react-router-dom'
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react'

import CinemaScene from '../components/cinema/CinemaScene'

function Cinema() {
  const navigate = useNavigate()

  return (
    <main
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#10141D',
      }}
    >

      {/* 3D CINEMA */}

      <CinemaScene />

      {/* BACK BUTTON */}

      <button
        onClick={() => navigate('/')}
        style={{
          position: 'absolute',
          top: '28px',
          left: '30px',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          padding: '12px 18px',
          color: '#E8D5B5',
          background: 'rgba(20, 20, 22, 0.85)',
          border: '1px solid rgba(214, 180, 119, 0.3)',
          borderRadius: '10px',
          cursor: 'pointer',
          backdropFilter: 'blur(14px)',
        }}
      >
        <ArrowLeft size={17} />
        Back to ARENA
      </button>

      {/* CINEMA TITLE */}

      <div
        style={{
          position: 'absolute',
          top: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          textAlign: 'center',
          pointerEvents: 'none',
          color: '#F0D7AE',
        }}
      >
        <span
          style={{
            fontSize: '10px',
            letterSpacing: '4px',
            color: '#C9A66D',
          }}
        >
          ARENA CINEMA EXPERIENCE
        </span>

        <h1
          style={{
            margin: '8px 0 0',
            fontSize: '25px',
            fontWeight: 500,
            letterSpacing: '1px',
          }}
        >
          Explore the Cinema.
        </h1>
      </div>

      {/* VIEWER INSTRUCTION */}

      <div
        style={{
          position: 'absolute',
          bottom: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          padding: '12px 20px',
          borderRadius: '30px',
          background: 'rgba(20, 20, 22, 0.8)',
          border: '1px solid rgba(214, 180, 119, 0.2)',
          color: '#E8D5B5',
          fontSize: '12px',
          letterSpacing: '1px',
          pointerEvents: 'none',
          backdropFilter: 'blur(12px)',
        }}
      >
        <RotateCcw size={15} />
        DRAG TO EXPLORE
        <Sparkles size={14} />
      </div>

    </main>
  )
}

export default Cinema
