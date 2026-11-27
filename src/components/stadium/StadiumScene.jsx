import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

import CricketField from './CricketField'
import SeatingBowl from './SeatingBowl'
import StadiumRoof from './StadiumRoof'
import StadiumLights from './StadiumLights'
import StadiumExterior from './StadiumExterior'
import VIPHospitality from './VIPHospitality'
import StadiumScoreboard from './StadiumScoreboard'
import FieldDetails from './FieldDetails'

// Environment — road only
import ApproachRoad from './environment/ApproachRoad'

// ==========================================
// STADIUM MODEL
// ==========================================

function StadiumModel() {
  return (
    <>
      {/* Background and atmosphere */}
      <color attach="background" args={['#101827']} />

      <fog attach="fog" args={['#101827', 55, 110]} />

      {/* Ambient illumination */}
      <ambientLight intensity={1.2} />

      {/* Main stadium lighting */}
      <directionalLight
        position={[10, 20, 10]}
        intensity={2}
        castShadow
      />

      <directionalLight
        position={[-12, 10, -10]}
        intensity={1}
        color="#d6b77a"
        castShadow
      />

      {/* ======================================
          MAIN STADIUM
      ====================================== */}

      <CricketField />

      <FieldDetails />

      <SeatingBowl />

      <VIPHospitality />

      <StadiumScoreboard />

      <StadiumExterior />

      <StadiumRoof />

      <StadiumLights />

      {/* ======================================
          EXTERIOR ENVIRONMENT
          ROAD ONLY
      ====================================== */}

      <ApproachRoad />
    </>
  )
}

// ==========================================
// MAIN STADIUM SCENE
// ==========================================

function StadiumScene() {
  return (
    <Canvas
      camera={{
        position: [23, 17, 25],
        fov: 42,
        near: 0.1,
        far: 150,
      }}

      // High-quality rendering
      dpr={[1, 2]}

      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      }}
    >
      <StadiumModel />

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={15}
        maxDistance={42}
        minPolarAngle={0.25}
        maxPolarAngle={1.4}
        target={[0, 1.5, 0]}
      />
    </Canvas>
  )
}

export default StadiumScene