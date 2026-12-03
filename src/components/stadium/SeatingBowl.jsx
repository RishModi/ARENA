import {
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react'

import { useFrame } from '@react-three/fiber'

import * as THREE from 'three'
import { Text } from '@react-three/drei'

const GOLD = '#c9a96e'
const STAIR_COLOR = '#b0a79a'

const STAND_ANGLE_WIDTH = Math.PI / 4 - 0.025

// ==========================================
// STAND CONFIGURATION
// ==========================================

export const STANDS = [
  {
    id: 'sachin',
    name: 'Sachin Tendulkar Stand',
    angle: 0,
  },
  {
    id: 'virat',
    name: 'Virat Kohli Stand',
    angle: Math.PI / 2,
  },
  {
    id: 'kapil',
    name: 'Kapil Dev Stand',
    angle: Math.PI,
  },
  {
    id: 'rohit',
    name: 'Rohit Sharma Stand',
    angle: (Math.PI * 3) / 2,
  },
]

// ==========================================
// ANGLE UTILITIES
// ==========================================

function getAngleDifference(angle, center) {
  return Math.atan2(
    Math.sin(angle - center),
    Math.cos(angle - center)
  )
}

// ==========================================
// INDIVIDUAL SEATS
// ==========================================

function TierSeats({
  standId,
  tierId,
  innerRadius,
  baseY,
  radialStep,
  rowRise,
  rows,
  color,
  standAngle,
  highlighted = false,
  selectedSeat = null,
  onSelectSeat,
  onTierPointerOver,
  onTierPointerOut,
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

        const difference = getAngleDifference(
          angle,
          standAngle
        )

        if (Math.abs(difference) > STAND_ANGLE_WIDTH) {
          continue
        }

        const radius =
          innerRadius +
          row * radialStep +
          radialStep / 2

        items.push({
          id: `${standId}-${tierId}-r${String(row + 1).padStart(2, '0')}-s${String(seat + 1).padStart(3, '0')}`,
          row: row + 1,
          seat: seat + 1,
          x: Math.cos(angle) * radius,
          z: Math.sin(angle) * radius,
          y: baseY + row * rowRise,
          angle,
        })
      }
    }

    return items
  }, [
    innerRadius,
    baseY,
    radialStep,
    rowRise,
    rows,
    seatsPerRow,
    standAngle,
    standId,
    tierId,
  ])

  useLayoutEffect(() => {
  if (!seatRef.current || !backRef.current) return

  const seatObject = new THREE.Object3D()
  const backObject = new THREE.Object3D()

  const normalColor = new THREE.Color(
    highlighted ? '#FFF1C2' : color
  )

  const selectedColor = new THREE.Color('#800020')

  seats.forEach((seat, index) => {
    const rotation = -seat.angle - Math.PI / 2

    // SEAT POSITION

    seatObject.position.set(
      seat.x,
      seat.y + 0.10,
      seat.z
    )

    seatObject.rotation.set(0, rotation, 0)
    seatObject.updateMatrix()

    seatRef.current.setMatrixAt(
      index,
      seatObject.matrix
    )

    // SEAT BACK POSITION

    backObject.position.set(
      seat.x,
      seat.y + 0.22,
      seat.z
    )

    backObject.rotation.set(0, rotation, 0)
    backObject.translateZ(-0.10)
    backObject.updateMatrix()

    backRef.current.setMatrixAt(
      index,
      backObject.matrix
    )

    // INDIVIDUAL SEAT COLOUR

    const isSelected = selectedSeat?.id === seat.id

    const instanceColor = isSelected
      ? selectedColor
      : normalColor

    seatRef.current.setColorAt(index, instanceColor)
    backRef.current.setColorAt(index, instanceColor)
  })

  seatRef.current.instanceMatrix.needsUpdate = true
  backRef.current.instanceMatrix.needsUpdate = true

  if (seatRef.current.instanceColor) {
    seatRef.current.instanceColor.needsUpdate = true
  }

  if (backRef.current.instanceColor) {
    backRef.current.instanceColor.needsUpdate = true
  }

  seatRef.current.computeBoundingSphere()
  backRef.current.computeBoundingSphere()

}, [seats, highlighted, selectedSeat?.id, color])

  const handleSeatClick = (event) => {
    event.stopPropagation()

    const seat = seats[event.instanceId]

    if (!seat) return

    onSelectSeat?.({
      id: seat.id,
      standId,
      tierId,
      row: seat.row,
      seat: seat.seat,
    })
  }


  return (
    <group>
      {/* SEAT BASES */}

      <instancedMesh
        ref={seatRef}
        args={[null, null, seats.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
        onClick={handleSeatClick}
        onPointerOver={onTierPointerOver}
        onPointerOut={onTierPointerOut}
      >
        <boxGeometry args={[0.28, 0.075, 0.24]} />

        <meshStandardMaterial
          color="#ffffff"
          roughness={0.82}
          metalness={0}
          emissive={highlighted ? '#c58b32' : '#000000'}
          emissiveIntensity={highlighted ? 0.5 : 0}
          toneMapped={true}
        />
      </instancedMesh>

      {/* SEAT BACKS */}

      <instancedMesh
        ref={backRef}
        args={[null, null, seats.length]}
        castShadow
        frustumCulled={false}
        onClick={handleSeatClick}
        onPointerOver={onTierPointerOver}
        onPointerOut={onTierPointerOut}
      >
        <boxGeometry args={[0.28, 0.22, 0.06]} />

        <meshStandardMaterial
          color="#ffffff"
          roughness={0.82}
          metalness={0}
          emissive={highlighted ? '#c58b32' : '#000000'}
          emissiveIntensity={highlighted ? 0.5 : 0}
          toneMapped={true}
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
  const railHeight = 0.48

  const totalLength = rows * radialStep
  const totalRise = (rows - 1) * rowRise

  const rotation = -angle - Math.PI / 2

  const railAngle = Math.atan2(
    totalRise,
    totalLength
  )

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
              const row = Math.min(
                index * 3,
                rows - 1
              )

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
                  <boxGeometry args={[0.045, railHeight, 0.045]} />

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
// FLOATING 3D TIER PRICE LABEL
// ==========================================

function TierPriceLabel({ price, position, rotation }) {
  if (price == null) return null

  return (
    <group
      position={position}
      rotation={rotation}
    >
      {/* GOLD OUTER FRAME */}

      <mesh raycast={() => null}>
        <boxGeometry args={[1.85, 0.48, 0.055]} />

        <meshStandardMaterial
          color="#b99a61"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* DARK GLASS BACKGROUND */}

      <mesh
        position={[0, 0, 0.035]}
        raycast={() => null}
      >
        <boxGeometry args={[1.77, 0.40, 0.025]} />

        <meshStandardMaterial
          color="#17191e"
          metalness={0.35}
          roughness={0.3}
        />
      </mesh>

      {/* PRICE TEXT */}

      <Text
        position={[0, 0, 0.055]}
        fontSize={0.22}
        maxWidth={1.65}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#ffe2a3"
        outlineWidth={0.003}
        outlineColor="#8a642c"
        frustumCulled={false}
        raycast={() => null}
      >
        ₹{Number(price).toLocaleString('en-IN')}
      </Text>
    </group>
  )
}

// ==========================================
// COMPLETE SEATING TIER
// ==========================================

function SeatingTier({
  name,
  tierId,
  innerRadius,
  baseY,
  rows,
  color,
  price,
  radialStep = 0.13,
  rowRise = 0.075,
  standAngle,
  selectedTier,
  isStandSelected,
  onSelectStand,
  onSelectTier,
  standId,
  selectedSeat,
  onSelectSeat,
  seatView = false,
  onTierRestored = () => {},
}) {
  const outerRadius =
    innerRadius + rows * radialStep
  
    const priceLabelRadius =
  innerRadius + (rows * radialStep) / 2

const priceLabelPosition = [
  Math.cos(standAngle) * priceLabelRadius,
  baseY + (rows - 1) * rowRise + 0.72,
  Math.sin(standAngle) * priceLabelRadius,
]

  const staircaseAngles = [
    standAngle - Math.PI / 6,
    standAngle + Math.PI / 6,
  ]

  const handleTierClick = (event) => {
    event.stopPropagation()

    if (!isStandSelected) {
      onSelectStand?.()
      return
    }

    onSelectTier?.(tierId)
  }

  const handlePointerOver = (event) => {
    event.stopPropagation()
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = () => {
    document.body.style.cursor = 'auto'
  }

    const isSelected = selectedTier === tierId

    // ==========================================
// TIER RESTORATION ANIMATION
// ==========================================

const tierGroupRef = useRef(null)
const restorationNotifiedRef = useRef(false)

const shouldExplode = isSelected && !seatView

const EXPLODED_TIER_OFFSETS = {
  lower: { radial: 3.4, vertical: 2.2 },
  middle: { radial: 3.7, vertical: 2.2 },
  upper: { radial: 4.0, vertical: 2.2 },
  vip: { radial: 4.3, vertical: 1.8 },
}

const explodedOffset = EXPLODED_TIER_OFFSETS[tierId]

const radialOffset = shouldExplode
  ? explodedOffset.radial
  : 0

const verticalOffset = shouldExplode
  ? explodedOffset.vertical
  : 0

// Set the original exploded position when selecting a tier.
useLayoutEffect(() => {
  if (!tierGroupRef.current) return

  if (!seatView) {
    tierGroupRef.current.position.set(
      -Math.cos(standAngle) * radialOffset,
      verticalOffset,
      -Math.sin(standAngle) * radialOffset
    )

    restorationNotifiedRef.current = false
  }
}, [seatView, radialOffset, verticalOffset, standAngle])

// Smoothly restore the selected tier.
useFrame((_, delta) => {
  if (!seatView || !isSelected || !tierGroupRef.current) return

  const group = tierGroupRef.current

  const smoothness = 1 - Math.exp(-5 * delta)

  group.position.x = THREE.MathUtils.lerp(
    group.position.x,
    0,
    smoothness
  )

  group.position.y = THREE.MathUtils.lerp(
    group.position.y,
    0,
    smoothness
  )

  group.position.z = THREE.MathUtils.lerp(
    group.position.z,
    0,
    smoothness
  )

  const distance = group.position.length()

  if (
    distance < 0.015 &&
    !restorationNotifiedRef.current
  ) {
    group.position.set(0, 0, 0)

    restorationNotifiedRef.current = true

    onTierRestored?.()
  }
})

    // Exploded-view spacing for each tier
    

    

    return (
      <group ref={tierGroupRef}>

      {/* FLOATING TIER PRICE */}

      <TierPriceLabel
        price={price}
        position={priceLabelPosition}
        rotation={[0, -standAngle - Math.PI / 2, 0]}
      />

      {/* EXPLODED TIER TITLE */}

      {shouldExplode && (
        <group
          position={[
            Math.cos(standAngle) * (outerRadius + 0.55),
            baseY + rows * rowRise + 0.95,
            Math.sin(standAngle) * (outerRadius + 0.55),
          ]}
          rotation={[0, -standAngle - Math.PI / 2, 0]}
        >
          <Text
            fontSize={0.52}
            maxWidth={6}
            textAlign="center"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.09}
            color="#f3d7a0"
            outlineWidth={0.012}
            outlineColor="#8a642c"
            frustumCulled={false}
          >
            {name.toUpperCase()}
          </Text>
        </group>
      )}

      {/* CONCRETE SEATING PLATFORMS */}

      {Array.from({ length: rows }, (_, row) => {
        const radius =
          innerRadius + (row + 1) * radialStep

        const y = baseY + row * rowRise

        const innerRatio =
          1 - radialStep * 0.82 / radius

        return (
          <mesh
            key={`${name}-step-${row}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, y + 0.025, 0]}
            scale={[radius, radius, 1]}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
            onClick={handleTierClick}
            receiveShadow
          >
            <ringGeometry
              args={[
                innerRatio,
                1,
                180,
                1,
                -(standAngle + STAND_ANGLE_WIDTH),
                STAND_ANGLE_WIDTH * 2,
              ]}
            />

            <meshStandardMaterial
              color={isSelected ? GOLD : '#77736e'}
              emissive={isSelected ? '#8a642c' : '#000000'}
              emissiveIntensity={isSelected ? 0.28 : 0}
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
        standAngle={standAngle}
        highlighted={isSelected}
        onTierPointerOver={handlePointerOver}
        onTierPointerOut={handlePointerOut}
        standId={standId}
        tierId={tierId}
        selectedSeat={selectedSeat}
        onSelectSeat={onSelectSeat}
      />

      {/* FULL TIER CLICK DETECTION */}

      <mesh
        position={[
          0,
          baseY + rows * rowRise + 0.32,
          0,
        ]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={handleTierClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <ringGeometry
          args={[
            innerRadius,
            outerRadius,
            180,
            1,
            -(standAngle + STAND_ANGLE_WIDTH),
            STAND_ANGLE_WIDTH * 2,
          ]}
        />

        <meshBasicMaterial
          transparent
          opacity={0}
          colorWrite={false}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* REAR CONCRETE FASCIA */}

      <mesh
        position={[
          0,
          baseY + rows * rowRise,
          0,
        ]}
        scale={[
          outerRadius,
          1,
          outerRadius,
        ]}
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

      {/* RADIAL STAIRCASES */}

      {staircaseAngles.map((angle, index) => (
        <RadialStaircase
          key={`${name}-staircase-${index}`}
          angle={angle}
          innerRadius={innerRadius}
          baseY={baseY}
          rows={rows}
          radialStep={radialStep}
          rowRise={rowRise}
        />
      ))}
    </group>
  )
}

// ==========================================
// PREMIUM CRICKETER STAND SIGNAGE
// ==========================================

function StandSign({
  name,
  angle,
  onSelect,
}) {
  const radius = 13.25
  const signHeight = 5.82

  const handleClick = (event) => {
    event.stopPropagation()
    onSelect?.()
  }

  return (
    <group
      position={[
        Math.cos(angle) * radius,
        signHeight,
        Math.sin(angle) * radius,
      ]}
      rotation={[
        0,
        -angle - Math.PI / 2,
        0,
      ]}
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
          roughness={0.3}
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

      <mesh onClick={handleClick}>
        <boxGeometry args={[3.55, 0.42, 0.14]} />

        <meshStandardMaterial
          color="#b99a61"
          metalness={0.78}
          roughness={0.3}
        />
      </mesh>

      {/* DARK GLASS */}

      <mesh
        position={[0, 0, 0.085]}
        onClick={handleClick}
      >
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
// COMPLETE INDIVIDUAL STAND
// ==========================================

function CricketStand({
  stand,
  tierPrices,
  selectedTier,
  isStandSelected,
  onSelectStand,
  onSelectTier,
  selectedSeat,
  onSelectSeat,
  seatView = false,
  onTierRestored,
}) {
  const selectThisStand = () => {
    onSelectStand(stand.id)
  }

  return (
    <group>
      {/* LOWER TIER */}

      <SeatingTier
        name="Lower Stand"
        tierId="lower"
        innerRadius={7.85}
        baseY={0.55}
        rows={9}
        color="#78D1B6"
        standAngle={stand.angle}
        selectedTier={selectedTier}
        onSelectStand={selectThisStand}
        onSelectTier={onSelectTier}
        isStandSelected={isStandSelected}
        standId={stand.id}
        selectedSeat={selectedSeat}
        onSelectSeat={onSelectSeat}
        seatView={seatView}
        onTierRestored={onTierRestored}
        price={tierPrices?.lower}
      />

      {/* MIDDLE TIER */}

      <SeatingTier
        name="Middle Stand"
        tierId="middle"
        innerRadius={9.45}
        baseY={1.55}
        rows={9}
        color="#FF2800"
        standAngle={stand.angle}
        selectedTier={selectedTier}
        onSelectStand={selectThisStand}
        onSelectTier={onSelectTier}
        isStandSelected={isStandSelected}
        standId={stand.id}
        selectedSeat={selectedSeat}
        onSelectSeat={onSelectSeat}
        seatView={seatView}
        onTierRestored={onTierRestored}
        price={tierPrices?.middle}
      />

      {/* UPPER TIER */}

      <SeatingTier
        name="Upper Stand"
        tierId="upper"
        innerRadius={10.95}
        baseY={2.60}
        rows={9}
        color="#0FFF50"
        standAngle={stand.angle}
        selectedTier={selectedTier}
        onSelectStand={selectThisStand}
        onSelectTier={onSelectTier}
        isStandSelected={isStandSelected}
        standId={stand.id}
        selectedSeat={selectedSeat}
        onSelectSeat={onSelectSeat}
        seatView={seatView}
        onTierRestored={onTierRestored}
        price={tierPrices?.upper}
      />

      {/* VIP PAVILION */}

      <SeatingTier
        name="VIP Pavilion"
        tierId="vip"
        innerRadius={12.40}
        baseY={3.65}
        rows={6}
        radialStep={0.12}
        color="#F8B500"
        standAngle={stand.angle}
        selectedTier={selectedTier}
        onSelectStand={selectThisStand}
        onSelectTier={onSelectTier}
        isStandSelected={isStandSelected}
        standId={stand.id}
        selectedSeat={selectedSeat}
        onSelectSeat={onSelectSeat}
        seatView={seatView}
        onTierRestored={onTierRestored}
        price={tierPrices?.vip}
      />

      {/* STAND SIGNAGE */}

      <StandSign
        name={stand.name}
        angle={stand.angle}
        onSelect={selectThisStand}
      />
    </group>
  )
}

// ==========================================
// COMPLETE SEATING BOWL
// ==========================================

function SeatingBowl({
  selectedStand = null,
  selectedTier = null,
  selectedSeat = null,
  seatView = false,
  tierPrices = {},
  onSelectStand = () => {},
  onSelectTier = () => {},
  onSelectSeat = () => {},
  onTierRestored = () => {},
}) {
  const visibleStands = selectedStand
    ? STANDS.filter(
        (stand) => stand.id === selectedStand
      )
    : STANDS

  return (
    <group>
      {visibleStands.map((stand) => (
        <CricketStand
          key={stand.id}
          stand={stand}
          tierPrices={tierPrices}
          selectedTier={selectedTier}
          isStandSelected={selectedStand === stand.id}
          onSelectStand={onSelectStand}
          onSelectTier={onSelectTier}
          selectedSeat={selectedSeat}
          onSelectSeat={onSelectSeat}
          seatView={seatView}
          onTierRestored={onTierRestored}
        />
      ))}
    </group>
  )
}

export default SeatingBowl