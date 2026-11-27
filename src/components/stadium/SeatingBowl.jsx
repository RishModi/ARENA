import {
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react'

import * as THREE from 'three'
import { Text } from '@react-three/drei'

const GOLD = '#c9a96e'
const STAIR_COLOR = '#b0a79a'

// ==========================================
// INDIVIDUAL SEATS
// ==========================================

function TierSeats({
  innerRadius,
  baseY,
  radialStep,
  rowRise,
  rows,
  color,
  seatsPerRow = 180,
}) {
  const seatRef = useRef(null)
  const backRef = useRef(null)

  const seats = useMemo(() => {
    const items = []
    const aisleSpacing = seatsPerRow / 6

    for (let row = 0; row < rows; row++) {
      for (let seat = 0; seat < seatsPerRow; seat++) {
        const positionInSection = seat % aisleSpacing

        if (positionInSection < 2) continue

        const angle = (seat / seatsPerRow) * Math.PI * 2
        const radius = innerRadius + row * radialStep + radialStep / 2

        items.push({
          x: Math.cos(angle) * radius,
          z: Math.sin(angle) * radius,
          y: baseY + row * rowRise,
          angle,
        })
      }
    }

    return items
  }, [innerRadius, baseY, radialStep, rowRise, rows, seatsPerRow])

  useLayoutEffect(() => {
    if (!seatRef.current || !backRef.current) return

    const seatObject = new THREE.Object3D()
    const backObject = new THREE.Object3D()

    seats.forEach((seat, index) => {
      const rotation = -seat.angle - Math.PI / 2

      seatObject.position.set(
        seat.x,
        seat.y + 0.10,
        seat.z
      )

      seatObject.rotation.set(0, rotation, 0)
      seatObject.updateMatrix()

      seatRef.current.setMatrixAt(index, seatObject.matrix)

      backObject.position.set(
        seat.x,
        seat.y + 0.22,
        seat.z
      )

      backObject.rotation.set(0, rotation, 0)
      backObject.translateZ(-0.10)
      backObject.updateMatrix()

      backRef.current.setMatrixAt(index, backObject.matrix)
    })

    seatRef.current.instanceMatrix.needsUpdate = true
    backRef.current.instanceMatrix.needsUpdate = true

    seatRef.current.computeBoundingSphere()
    backRef.current.computeBoundingSphere()
  }, [seats])

  return (
    <group>
      <instancedMesh
        ref={seatRef}
        args={[null, null, seats.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <boxGeometry args={[0.28, 0.075, 0.24]} />

        <meshStandardMaterial
          color={color}
          roughness={0.68}
          metalness={0.04}
        />
      </instancedMesh>

      <instancedMesh
        ref={backRef}
        args={[null, null, seats.length]}
        castShadow
        frustumCulled={false}
      >
        <boxGeometry args={[0.28, 0.22, 0.06]} />

        <meshStandardMaterial
          color={color}
          roughness={0.65}
        />
      </instancedMesh>
    </group>
  )
}


// ==========================================
// STADIUM STAIRCASE
// ==========================================

function RadialStaircase({
  angle,
  innerRadius,
  baseY,
  rows,
  radialStep,
  rowRise,
}) {
  const stairWidth = 0.34

  const railOffset = 0.235

  // REDUCED RAILING HEIGHT
  const railHeight = 0.48

  const totalLength = rows * radialStep
  const totalRise = (rows - 1) * rowRise

  const rotation = -angle - Math.PI / 2

  const railAngle = Math.atan2(totalRise, totalLength)

  return (
    <group
      position={[
        Math.cos(angle) * innerRadius,
        0,
        Math.sin(angle) * innerRadius,
      ]}
      rotation={[0, rotation, 0]}
    >

      {/* INDIVIDUAL STAIR TREADS */}

      {Array.from({ length: rows }, (_, row) => {
        const distance = (row + 0.5) * radialStep

        return (
          <mesh
            key={`stair-${row}`}
            position={[
              0,
              baseY + row * rowRise + 0.045,
              -distance,
            ]}
            receiveShadow
            castShadow
          >
            <boxGeometry
              args={[
                stairWidth,
                0.09,
                radialStep * 0.94,
              ]}
            />

            <meshStandardMaterial
              color={STAIR_COLOR}
              roughness={0.9}
            />
          </mesh>
        )
      })}


      {/* HANDRAIL SUPPORT POSTS */}

      {[-railOffset, railOffset].map((side) => (
        <group key={`rail-side-${side}`}>

          {Array.from(
            { length: Math.ceil(rows / 3) + 1 },
            (_, index) => {
              const row = Math.min(index * 3, rows - 1)

              const distance = row * radialStep

              const y =
                baseY +
                row * rowRise +
                railHeight / 2

              return (
                <mesh
                  key={`post-${side}-${index}`}
                  position={[
                    side,
                    y,
                    -distance,
                  ]}
                  castShadow
                >
                  <boxGeometry
                    args={[0.045, railHeight, 0.045]}
                  />

                  <meshStandardMaterial
                    color={GOLD}
                    metalness={0.82}
                    roughness={0.28}
                  />
                </mesh>
              )
            }
          )}

        </group>
      ))}


      {/* SLIM CONTINUOUS HANDRAILS */}

      {[-railOffset, railOffset].map((side) => (
        <mesh
          key={`handrail-${side}`}
          position={[
            side,
            baseY + railHeight + totalRise / 2,
            -totalLength / 2,
          ]}
          rotation={[railAngle, 0, 0]}
          castShadow
        >
          <boxGeometry
            args={[
              0.035,
              0.035,
              Math.sqrt(
                totalLength * totalLength +
                totalRise * totalRise
              ),
            ]}
          />

          <meshStandardMaterial
            color={GOLD}
            metalness={0.88}
            roughness={0.24}
          />
        </mesh>
      ))}

    </group>
  )
}


// ==========================================
// COMPLETE SEATING TIER
// ==========================================

function SeatingTier({
  name,
  innerRadius,
  baseY,
  rows,
  color,
  radialStep = 0.13,
  rowRise = 0.075,
}) {
  const outerRadius = innerRadius + rows * radialStep

  return (
    <group>

      {/* CONCRETE SEATING PLATFORMS */}

      {Array.from({ length: rows }, (_, row) => {
        const radius = innerRadius + (row + 1) * radialStep
        const y = baseY + row * rowRise

        const innerRatio = 1 - radialStep * 0.82 / radius

        return (
          <mesh
            key={`${name}-step-${row}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, y + 0.025, 0]}
            scale={[radius, radius, 1]}
            receiveShadow
          >
            <ringGeometry args={[innerRatio, 1, 180]} />

            <meshStandardMaterial
              color="#77736e"
              roughness={0.92}
              side={THREE.DoubleSide}
            />
          </mesh>
        )
      })}


      {/* INDIVIDUAL SEATS */}

      <TierSeats
        innerRadius={innerRadius}
        baseY={baseY}
        radialStep={radialStep}
        rowRise={rowRise}
        rows={rows}
        color={color}
      />


      {/* REAR CONCRETE FASCIA */}

      <mesh
        position={[0, baseY + rows * rowRise, 0]}
        scale={[outerRadius, 1, outerRadius]}
      >
        <cylinderGeometry
          args={[1, 1, 0.48, 180, 1, true]}
        />

        <meshStandardMaterial
          color="#34343a"
          roughness={0.82}
          metalness={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>


      {/* SIX RADIAL STAIRCASES */}

      {Array.from({ length: 6 }, (_, index) => {
        const angle =
          (index / 6) * Math.PI * 2 +
          THREE.MathUtils.degToRad(1)

        return (
          <RadialStaircase
            key={`${name}-staircase-${index}`}
            angle={angle}
            innerRadius={innerRadius}
            baseY={baseY}
            rows={rows}
            radialStep={radialStep}
            rowRise={rowRise}
          />
        )
      })}

    </group>
  )
}


// ==========================================
// PREMIUM CRICKETER STAND SIGNAGE
// ==========================================

function StandSign({ name, angle }) {
  const radius = 13.25
  const signHeight = 5.82

  return (
    <group
      position={[
        Math.cos(angle) * radius,
        signHeight,
        Math.sin(angle) * radius,
      ]}
      rotation={[0, -angle - Math.PI / 2, 0]}
    >

      {/* LEFT SUPPORT */}

      <mesh position={[-1.35, -0.32, 0]}>
        <boxGeometry args={[0.095, 0.64, 0.11]} />

        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* RIGHT SUPPORT */}

      <mesh position={[1.35, -0.32, 0]}>
        <boxGeometry args={[0.095, 0.64, 0.11]} />

        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* SUPPORT BASE PLATES */}

      {[-1.35, 1.35].map((x) => (
        <mesh
          key={`base-${x}`}
          position={[x, -0.61, 0]}
        >
          <boxGeometry args={[0.22, 0.055, 0.18]} />

          <meshStandardMaterial
            color="#a98952"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* GOLD FRAME */}

      <mesh>
        <boxGeometry args={[3.55, 0.42, 0.14]} />

        <meshStandardMaterial
          color="#b99a61"
          metalness={0.78}
          roughness={0.3}
        />
      </mesh>

      {/* DARK GLASS */}

      <mesh position={[0, 0, 0.085]}>
        <boxGeometry args={[3.43, 0.34, 0.08]} />

        <meshStandardMaterial
          color="#11151b"
          metalness={0.48}
          roughness={0.28}
        />
      </mesh>

      {/* LETTERING */}

      <Text
        position={[0, 0, 0.22]}
        fontSize={0.16}
        maxWidth={3.2}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.025}
        color="#ffe2a3"
        outlineWidth={0.005}
        outlineColor="#ffe2a3"
        frustumCulled={false}
      >
        {name.toUpperCase()}
      </Text>

    </group>
  )
}


// ==========================================
// STAND SIGNAGE
// ==========================================

function StandSignage() {
  const stands = [
    { name: 'SACHIN TENDULKAR STAND', angle: 0 },
    { name: 'VIRAT KOHLI STAND', angle: Math.PI / 2 },
    { name: 'KAPIL DEV STAND', angle: Math.PI },
    { name: 'ROHIT SHARMA STAND', angle: (Math.PI * 3) / 2 },
  ]

  return (
    <group>
      {stands.map((stand) => (
        <StandSign
          key={stand.name}
          name={stand.name}
          angle={stand.angle}
        />
      ))}
    </group>
  )
}


// ==========================================
// COMPLETE SEATING BOWL
// ==========================================

function SeatingBowl() {
  return (
    <group>

      {/* LOWER GENERAL STAND */}

      <SeatingTier
        name="Lower Stand"
        innerRadius={7.85}
        baseY={0.55}
        rows={9}
        color="#285873"
      />

      {/* MIDDLE STAND */}

      <SeatingTier
        name="Middle Stand"
        innerRadius={9.45}
        baseY={1.55}
        rows={9}
        color="#7c3048"
      />

      {/* UPPER STAND */}

      <SeatingTier
        name="Upper Stand"
        innerRadius={10.95}
        baseY={2.60}
        rows={9}
        color="#304568"
      />

      {/* VIP PAVILION */}

      <SeatingTier
        name="VIP Pavilion"
        innerRadius={12.40}
        baseY={3.65}
        rows={6}
        radialStep={0.12}
        color="#a17c43"
      />

      {/* RAISED STAND HOARDINGS */}

      <StandSignage />

    </group>
  )
}

export default SeatingBowl