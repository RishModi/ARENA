import { useEffect, useRef } from 'react'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

import * as THREE from 'three'

import CricketField from './CricketField'
import FieldDetails from './FieldDetails'
import SeatingBowl, { STANDS } from './SeatingBowl'
import VIPHospitality from './VIPHospitality'
import StadiumScoreboard from './StadiumScoreboard'
import StadiumExterior from './StadiumExterior'
import StadiumRoof from './StadiumRoof'
import StadiumLights from './StadiumLights'

import ApproachRoad from './environment/ApproachRoad'

// ==========================================
// CAMERA RIG
// ==========================================

function CameraRig({ selectedStand, controlsRef }) {
  const { camera } = useThree()

  const isAnimating = useRef(false)

  const targetPosition = useRef(
    new THREE.Vector3(23, 17, 25)
  )

  const targetLookAt = useRef(
    new THREE.Vector3(0, 1.5, 0)
  )

  useEffect(() => {
    const controls = controlsRef.current

    if (selectedStand) {
      const stand = STANDS.find(
        (item) => item.id === selectedStand
      )

      if (!stand) return

      const angle = stand.angle

      // Camera stays INSIDE the stadium,
      // facing the selected stand.

      targetPosition.current.set(
        -Math.cos(angle) * 6.5,
        8.5,
        -Math.sin(angle) * 6.5
      )

      // Look directly towards the selected tiers.

      targetLookAt.current.set(
        Math.cos(angle) * 10.4,
        3.1,
        Math.sin(angle) * 10.4
      )

    } else {
      // Return to complete stadium overview.

      targetPosition.current.set(23, 17, 25)

      targetLookAt.current.set(0, 1.5, 0)
    }

    // Start camera movement.

    isAnimating.current = true

    if (controls) {
      controls.enabled = false
    }

  }, [selectedStand, controlsRef])

  useFrame((_, delta) => {
    if (!isAnimating.current) return

    const controls = controlsRef.current

    if (!controls) return

    // Smooth camera movement.

    const smoothness = 1 - Math.exp(-2.2 * delta)

    camera.position.lerp(
      targetPosition.current,
      smoothness
    )

    controls.target.lerp(
      targetLookAt.current,
      smoothness
    )

    controls.update()

    // Check whether the camera has reached its destination.

    const positionDistance = camera.position.distanceTo(
      targetPosition.current
    )

    const targetDistance = controls.target.distanceTo(
      targetLookAt.current
    )

    if (
      positionDistance < 0.035 &&
      targetDistance < 0.035
    ) {
      camera.position.copy(targetPosition.current)

      controls.target.copy(targetLookAt.current)

      controls.update()

      // Stop animation and return control to the user.

      isAnimating.current = false

      controls.enabled = true
    }
  })

  return null
}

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
  const controlsRef = useRef()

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

      <CameraRig
        selectedStand={selectedStand}
        controlsRef={controlsRef}
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={7}
        maxDistance={38}
        minPolarAngle={0.2}
        maxPolarAngle={1.45}
        target={[0, 1.5, 0]}
      />

    </Canvas>
  )
}

export default StadiumScene