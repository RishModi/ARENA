import { useEffect, useRef } from 'react'

import {
  Canvas,
  useFrame,
  useThree,
} from '@react-three/fiber'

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
// SEAT CONFIGURATION
// ==========================================

const SEAT_TIER_CONFIG = {
  lower: {
    innerRadius: 7.85,
    baseY: 0.55,
    radialStep: 0.13,
    rowRise: 0.075,
  },

  middle: {
    innerRadius: 9.45,
    baseY: 1.55,
    radialStep: 0.13,
    rowRise: 0.075,
  },

  upper: {
    innerRadius: 10.95,
    baseY: 2.60,
    radialStep: 0.13,
    rowRise: 0.075,
  },

  vip: {
    innerRadius: 12.40,
    baseY: 3.65,
    radialStep: 0.12,
    rowRise: 0.075,
  },
}

// ==========================================
// CAMERA RIG
// ==========================================

function CameraRig({
  selectedStand,
  selectedTier,
  selectedSeat,
  seatView,
  tierRestored,
  controlsRef,
}) {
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

    // ======================================
    // SEAT VIEW CAMERA
    // ======================================

    if (seatView) {
      if (
        !tierRestored ||
        !selectedSeat ||
        !selectedTier
      ) {
        return
      }

      const tier = SEAT_TIER_CONFIG[selectedTier]

      if (!tier) return

      const seatAngle =
        ((selectedSeat.seat - 1) / 180) *
        Math.PI * 2

      const seatRadius =
        tier.innerRadius +
        (selectedSeat.row - 1) * tier.radialStep +
        tier.radialStep / 2

      const seatX =
        Math.cos(seatAngle) * seatRadius

      const seatZ =
        Math.sin(seatAngle) * seatRadius

      const seatY =
        tier.baseY +
        (selectedSeat.row - 1) * tier.rowRise

      // Camera eye position.

      targetPosition.current.set(
        seatX + Math.cos(seatAngle) * 0.12,
        seatY + 1.05,
        seatZ + Math.sin(seatAngle) * 0.12
      )

      // Initial viewing direction: cricket field.

      targetLookAt.current.set(
        seatX - Math.cos(seatAngle) * 12,
        seatY + 0.85,
        seatZ - Math.sin(seatAngle) * 12
      )

      isAnimating.current = true

      if (controls) {
        controls.enabled = false
      }

      return
    }

    // ======================================
    // NORMAL STAND CAMERA
    // ======================================

    if (selectedStand) {
      const stand = STANDS.find(
        (item) => item.id === selectedStand
      )

      if (!stand) return

      const angle = stand.angle

      targetPosition.current.set(
        -Math.cos(angle) * 6.5,
        8.5,
        -Math.sin(angle) * 6.5
      )

      targetLookAt.current.set(
        Math.cos(angle) * 10.4,
        3.1,
        Math.sin(angle) * 10.4
      )

    } else {
      targetPosition.current.set(23, 17, 25)

      targetLookAt.current.set(0, 1.5, 0)
    }

    isAnimating.current = true

    if (controls) {
      controls.enabled = false
    }

  }, [
    selectedStand,
    selectedTier,
    selectedSeat,
    seatView,
    tierRestored,
    controlsRef,
  ])

  // ======================================
  // CAMERA ANIMATION
  // ======================================

  useFrame((_, delta) => {
    if (!isAnimating.current) return

    const controls = controlsRef.current

    if (!controls) return

    const smoothness =
      1 - Math.exp(-2.2 * delta)

    camera.position.lerp(
      targetPosition.current,
      smoothness
    )

    if (seatView) {
      // Camera looks towards the field during transition.
      camera.lookAt(targetLookAt.current)

    } else {
      controls.target.lerp(
        targetLookAt.current,
        smoothness
      )

      controls.update()
    }

    const positionDistance =
      camera.position.distanceTo(
        targetPosition.current
      )

    const targetDistance = seatView
      ? camera.getWorldDirection(
          new THREE.Vector3()
        ).angleTo(
          targetLookAt.current
            .clone()
            .sub(camera.position)
            .normalize()
        )
      : controls.target.distanceTo(
          targetLookAt.current
        )

    if (
      positionDistance < 0.035 &&
      targetDistance < 0.035
    ) {
      camera.position.copy(targetPosition.current)

      if (seatView) {
        camera.lookAt(targetLookAt.current)

        // OrbitControls must remain disabled.
        controls.enabled = false

      } else {
        controls.target.copy(targetLookAt.current)

        controls.update()

        controls.enabled = true
      }

      isAnimating.current = false
    }
  })

  return null
}

// ==========================================
// 360° SEAT LOOK CONTROLS
// ==========================================

function SeatLookControls({ enabled }) {
  const { camera, gl } = useThree()

  useEffect(() => {
    if (!enabled) return

    const element = gl.domElement

    let dragging = false

    let previousX = 0
    let previousY = 0

    const sensitivity = 0.004

    const previousTouchAction = element.style.touchAction

    element.style.touchAction = 'none'

    camera.rotation.order = 'YXZ'

    // ======================================
    // MOUSE / TOUCH DRAG
    // ======================================

    const handlePointerDown = (event) => {
      if (event.button !== 0) return

      dragging = true

      previousX = event.clientX
      previousY = event.clientY

      element.setPointerCapture(event.pointerId)
    }

    const handlePointerMove = (event) => {
      if (!dragging) return

      const deltaX = event.clientX - previousX
      const deltaY = event.clientY - previousY

      previousX = event.clientX
      previousY = event.clientY

      camera.rotation.y -= deltaX * sensitivity

      camera.rotation.x -= deltaY * sensitivity

      camera.rotation.x = THREE.MathUtils.clamp(
        camera.rotation.x,
        -1.25,
        1.25
      )
    }

    const handlePointerUp = (event) => {
      dragging = false

      if (element.hasPointerCapture(event.pointerId)) {
        element.releasePointerCapture(event.pointerId)
      }
    }

    // ======================================
    // TOUCHPAD SCROLL ROTATION
    // ======================================

    const handleWheel = (event) => {
      event.preventDefault()

      camera.rotation.y -= event.deltaX * 0.002

      camera.rotation.x -= event.deltaY * 0.002

      camera.rotation.x = THREE.MathUtils.clamp(
        camera.rotation.x,
        -1.25,
        1.25
      )
    }

    const handleContextMenu = (event) => {
      event.preventDefault()
    }

    element.addEventListener(
      'pointerdown',
      handlePointerDown
    )

    element.addEventListener(
      'pointermove',
      handlePointerMove
    )

    element.addEventListener(
      'pointerup',
      handlePointerUp
    )

    element.addEventListener(
      'pointercancel',
      handlePointerUp
    )

    element.addEventListener(
      'wheel',
      handleWheel,
      { passive: false }
    )

    element.addEventListener(
      'contextmenu',
      handleContextMenu
    )

    return () => {
      element.removeEventListener(
        'pointerdown',
        handlePointerDown
      )

      element.removeEventListener(
        'pointermove',
        handlePointerMove
      )

      element.removeEventListener(
        'pointerup',
        handlePointerUp
      )

      element.removeEventListener(
        'pointercancel',
        handlePointerUp
      )

      element.removeEventListener(
        'wheel',
        handleWheel
      )

      element.removeEventListener(
        'contextmenu',
        handleContextMenu
      )

      element.style.touchAction = previousTouchAction
    }

  }, [enabled, camera, gl])

  return null
}

// ==========================================
// STADIUM MODEL
// ==========================================

function StadiumModel({
  selectedStand,
  selectedTier,
  selectedSeat,
  seatView,
  onTierRestored,
  onSelectStand,
  onSelectTier,
  onSelectSeat,
}) {
  return (
    <>
      {/* BACKGROUND */}

      <color
        attach="background"
        args={['#101218']}
      />

      <fog
        attach="fog"
        args={['#101218', 55, 110]}
      />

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
        selectedStand={seatView ? null : selectedStand}
        selectedTier={selectedTier}
        selectedSeat={selectedSeat}
        seatView={seatView}
        onTierRestored={onTierRestored}
        onSelectStand={onSelectStand}
        onSelectTier={onSelectTier}
        onSelectSeat={onSelectSeat}
      />

      <VIPHospitality />

      <StadiumScoreboard />

      <StadiumExterior />

      <StadiumRoof />

      <StadiumLights />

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
  selectedSeat,
  seatView,
  tierRestored,
  onTierRestored,
  onSelectStand,
  onSelectTier,
  onSelectSeat,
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
        selectedSeat={selectedSeat}
        seatView={seatView}
        onTierRestored={onTierRestored}
        onSelectStand={onSelectStand}
        onSelectTier={onSelectTier}
        onSelectSeat={onSelectSeat}
      />

      <CameraRig
        selectedStand={selectedStand}
        selectedTier={selectedTier}
        selectedSeat={selectedSeat}
        seatView={seatView}
        tierRestored={tierRestored}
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

      <SeatLookControls
        enabled={seatView && tierRestored}
      />

    </Canvas>
  )
}

export default StadiumScene