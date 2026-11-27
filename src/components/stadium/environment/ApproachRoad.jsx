import { useMemo } from 'react'
import * as THREE from 'three'

const ROAD_COLOR = '#252a32'
const LINE_COLOR = '#e8e5dc'

// ==========================================
// CURVED CIRCULAR ROAD
// ==========================================

function CurvedRoad() {
  const roadGeometry = useMemo(() => {
    const shape = new THREE.Shape()

    shape.absarc(0, 0, 23, 0, Math.PI * 2, false)

    const hole = new THREE.Path()
    hole.absarc(0, 0, 19, 0, Math.PI * 2, true)

    shape.holes.push(hole)

    const geometry = new THREE.ShapeGeometry(shape, 160)
    geometry.rotateX(-Math.PI / 2)

    return geometry
  }, [])

  return (
    <mesh
      geometry={roadGeometry}
      position={[0, -0.49, 0]}
      receiveShadow
    >
      <meshStandardMaterial
        color={ROAD_COLOR}
        roughness={0.88}
      />
    </mesh>
  )
}

// ==========================================
// FOUR GATE CONNECTING ROADS
// ==========================================

function GateConnectingRoads() {
  const gates = [
    Math.PI / 4,
    (3 * Math.PI) / 4,
    (5 * Math.PI) / 4,
    (7 * Math.PI) / 4,
  ]

  return (
    <group>
      {gates.map((angle, index) => {
        const gateX = 15.45 * Math.cos(angle)
        const gateZ = 14.8 * Math.sin(angle)

        const forwardX = Math.cos(angle)
        const forwardZ = Math.sin(angle)

        const roadOffset = 2.4

        const centerX = gateX + forwardX * roadOffset
        const centerZ = gateZ + forwardZ * roadOffset

        return (
          <group
            key={index}
            position={[centerX, -0.49, centerZ]}
            rotation={[0, Math.PI / 2 - angle, 0]}
          >

            {/* Main connecting asphalt road */}
            <mesh receiveShadow>
              <boxGeometry args={[5.8, 0.035, 5.4]} />

              <meshStandardMaterial
                color={ROAD_COLOR}
                roughness={0.88}
              />
            </mesh>

            {/* Left road edge */}
            <mesh
              position={[-2.75, 0.025, 0]}
            >
              <boxGeometry args={[0.055, 0.012, 5.35]} />

              <meshBasicMaterial color={LINE_COLOR} />
            </mesh>

            {/* Right road edge */}
            <mesh
              position={[2.75, 0.025, 0]}
            >
              <boxGeometry args={[0.055, 0.012, 5.35]} />

              <meshBasicMaterial color={LINE_COLOR} />
            </mesh>

            {/* Centre lane markings */}
            {[-1.8, -0.6, 0.6, 1.8].map((offset) => (
              <mesh
                key={offset}
                position={[0, 0.027, offset]}
              >
                <boxGeometry args={[0.09, 0.012, 0.38]} />

                <meshBasicMaterial color={LINE_COLOR} />
              </mesh>
            ))}

          </group>
        )
      })}
    </group>
  )
}

// ==========================================
// CIRCULAR ROAD EDGE LINES
// ==========================================

function RoadEdgeLines() {
  return (
    <>
      {[19.15, 22.85].map((radius) => (
        <mesh
          key={radius}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.475, 0]}
        >
          <ringGeometry
            args={[radius - 0.025, radius + 0.025, 256]}
          />

          <meshBasicMaterial color={LINE_COLOR} />
        </mesh>
      ))}
    </>
  )
}

// ==========================================
// CIRCULAR ROAD LANE MARKINGS
// ==========================================

function LaneMarkings() {
  const markings = []

  for (let i = 0; i < 96; i++) {
    const angle = (i / 96) * Math.PI * 2
    const radius = 21

    markings.push({
      key: i,
      position: [
        Math.cos(angle) * radius,
        -0.465,
        Math.sin(angle) * radius,
      ],
      rotation: -angle,
    })
  }

  return (
    <>
      {markings.map((mark) => (
        <mesh
          key={mark.key}
          position={mark.position}
          rotation={[-Math.PI / 2, 0, mark.rotation]}
        >
          <planeGeometry args={[0.10, 0.65]} />

          <meshBasicMaterial color={LINE_COLOR} />
        </mesh>
      ))}
    </>
  )
}

// ==========================================
// STREETLIGHT
// ==========================================

function StreetLight() {
  return (
    <group>

      {/* Pole */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.07, 0.11, 4.4, 12]} />

        <meshStandardMaterial
          color="#555b63"
          metalness={0.75}
          roughness={0.3}
        />
      </mesh>

      {/* Horizontal arm */}
      <mesh position={[0.35, 4.25, 0]}>
        <boxGeometry args={[0.8, 0.08, 0.08]} />

        <meshStandardMaterial
          color="#777d84"
          metalness={0.7}
        />
      </mesh>

      {/* Lamp housing */}
      <mesh position={[0.7, 4.2, 0]}>
        <boxGeometry args={[0.55, 0.12, 0.3]} />

        <meshStandardMaterial
          color="#d9c9a4"
          emissive="#ffcf87"
          emissiveIntensity={1.8}
        />
      </mesh>

      {/* Light source */}
      <pointLight
        position={[0.7, 4.05, 0]}
        color="#ffd59a"
        intensity={65}
        distance={12}
        decay={2}
      />

      {/* Base */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.24, 16]} />

        <meshStandardMaterial color="#343a43" />
      </mesh>

    </group>
  )
}

// ==========================================
// STREETLIGHT SYSTEM
// ==========================================

function StreetLights() {
  const lights = []

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2

    lights.push({
      key: i,
      position: [
        Math.cos(angle) * 25,
        -0.45,
        Math.sin(angle) * 25,
      ],
      rotation: angle,
    })
  }

  return (
    <>
      {lights.map((light) => (
        <group
          key={light.key}
          position={light.position}
          rotation={[0, -light.rotation, 0]}
        >
          <StreetLight />
        </group>
      ))}
    </>
  )
}

// ==========================================
// COMPLETE APPROACH ROAD
// ==========================================

function ApproachRoad() {
  return (
    <group>
      <CurvedRoad />

      <GateConnectingRoads />

      <RoadEdgeLines />

      <LaneMarkings />

      <StreetLights />
    </group>
  )
}

export default ApproachRoad