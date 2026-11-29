import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

import * as THREE from 'three'

import CricketField from './CricketField'
import FieldDetails from './FieldDetails'
import SeatingBowl from './SeatingBowl'
import VIPHospitality from './VIPHospitality'
import StadiumScoreboard from './StadiumScoreboard'
import StadiumExterior from './StadiumExterior'
import StadiumRoof from './StadiumRoof'
import StadiumLights from './StadiumLights'

import ApproachRoad from './environment/ApproachRoad'

// ==========================================
// STADIUM MODEL
// ==========================================

function StadiumModel({
  selectedStand,
  selectedTier,
  onSelectStand,
  onSelectTier,
}) {
  return (
    <>
      {/* BACKGROUND */}

      <color attach="background" args={['#101218']} />

      <fog attach="fog" args={['#101218', 55, 110]} />

      {/* LIGHTING */}

      <ambientLight intensity={0.8} />

      <hemisphereLight
        skyColor="#dce6f2"
        groundColor="#29252a"
        intensity={1.1}
      />

      <directionalLight
        position={[15, 25, 10]}
        intensity={2}
        castShadow
      />

      <pointLight
        position={[0, 12, 0]}
        intensity={1.5}
        color="#e7c995"
      />

      {/* STADIUM COMPONENTS */}

      <CricketField />

      <FieldDetails />

      <SeatingBowl
        selectedStand={selectedStand}
        selectedTier={selectedTier}
        onSelectStand={onSelectStand}
        onSelectTier={onSelectTier}
      />

      <VIPHospitality />

      <StadiumScoreboard />

      <StadiumExterior />

      <StadiumRoof />

      <StadiumLights />

      {/* EXTERIOR ROAD */}

      <ApproachRoad />
    </>
  )
}

// ==========================================
// STADIUM SCENE
// ==========================================

function StadiumScene({
  selectedStand,
  selectedTier,
  onSelectStand,
  onSelectTier,
}) {
  return (
    <Canvas
      shadows
      camera={{
        position: [23, 17, 25],
        fov: 42,
        near: 0.1,
        far: 150,
      }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
      }}
    >

      <StadiumModel
        selectedStand={selectedStand}
        selectedTier={selectedTier}
        onSelectStand={onSelectStand}
        onSelectTier={onSelectTier}
      />

      <OrbitControls
        makeDefault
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