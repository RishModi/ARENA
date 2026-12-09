import { RoundedBox, Text } from '@react-three/drei'

const SEAT_COLORS = {
  silver: {
    body: '#73777C',
    cushion: '#A5A9AD',
    selected: '#72D6C0',
    label: '#D8DEE3',
  },
  gold: {
    body: '#8A6238',
    cushion: '#C69A61',
    selected: '#F0C878',
    label: '#F3D9A8',
  },
  recliner: {
    body: '#542638',
    cushion: '#754354',
    selected: '#E6B5C2',
    label: '#E9CC91',
  },
}

function getCategory(row, totalRows) {
  const progress = row / totalRows

  if (progress < 0.38) return 'silver'
  if (progress < 0.75) return 'gold'

  return 'recliner'
}

function CupHolder({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.105, 0.09, 0.12, 24]} />
        <meshStandardMaterial
          color="#171719"
          metalness={0.65}
          roughness={0.28}
        />
      </mesh>

      <mesh position={[0, 0.12, 0]}>
        <torusGeometry args={[0.095, 0.018, 12, 24]} />
        <meshStandardMaterial
          color="#D9B779"
          metalness={0.8}
          roughness={0.22}
        />
      </mesh>
    </group>
  )
}

function SeatArmrest({ position, color }) {
  return (
    <group position={position}>
      {/* Armrest base */}
      <RoundedBox
        args={[0.24, 0.43, 0.9]}
        radius={0.09}
        smoothness={5}
        position={[0, 0.22, 0]}
      >
        <meshPhysicalMaterial
          color={color}
          roughness={0.42}
          metalness={0.05}
        />
      </RoundedBox>

      {/* Padded armrest top */}
      <RoundedBox
        args={[0.27, 0.16, 0.94]}
        radius={0.075}
        smoothness={5}
        position={[0, 0.48, -0.015]}
      >
        <meshPhysicalMaterial
          color={color}
          roughness={0.3}
          clearcoat={0.25}
        />
      </RoundedBox>

      <CupHolder position={[0, 0.59, -0.27]} />
    </group>
  )
}

function CinemaSeat({
  position,
  category,
  seatId,
  selected,
  occupied,
  onClick,
}) {
  const colors = SEAT_COLORS[category]

  const mainColor = occupied
    ? '#333333'
    : selected
      ? colors.selected
      : colors.body

  const cushionColor = occupied
    ? '#444444'
    : selected
      ? colors.selected
      : colors.cushion

  const recliner = category === 'recliner'

  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation()

        if (!occupied && onClick) {
          onClick(seatId)
        }
      }}
    >
      {/* Main seat base */}
      <RoundedBox
        args={[0.94, 0.28, 0.92]}
        radius={0.12}
        smoothness={6}
        position={[0, 0.48, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          color={mainColor}
          roughness={0.48}
          metalness={0.02}
          clearcoat={0.22}
        />
      </RoundedBox>

      {/* Main sitting cushion */}
      <RoundedBox
        args={[0.91, 0.3, 0.88]}
        radius={0.14}
        smoothness={8}
        position={[0, 0.67, -0.035]}
        castShadow
      >
        <meshPhysicalMaterial
          color={cushionColor}
          roughness={0.68}
          clearcoat={0.15}
        />
      </RoundedBox>

      {/* Curved backrest */}
      <group
        position={[0, 1.13, 0.39]}
        rotation={[-0.13, 0, 0]}
      >
        <RoundedBox
          args={[0.94, recliner ? 1.28 : 1.12, 0.3]}
          radius={0.15}
          smoothness={8}
          position={[0, 0.12, 0]}
          castShadow
        >
          <meshPhysicalMaterial
            color={mainColor}
            roughness={0.52}
            clearcoat={0.2}
          />
        </RoundedBox>

        {/* Padded backrest centre */}
        <RoundedBox
          args={[0.77, recliner ? 1.08 : 0.92, 0.16]}
          radius={0.13}
          smoothness={8}
          position={[0, 0.13, -0.16]}
        >
          <meshPhysicalMaterial
            color={cushionColor}
            roughness={0.7}
          />
        </RoundedBox>

        {/* Headrest */}
        <RoundedBox
          args={[0.66, 0.29, 0.2]}
          radius={0.13}
          smoothness={8}
          position={[0, recliner ? 0.68 : 0.53, -0.15]}
        >
          <meshPhysicalMaterial
            color={cushionColor}
            roughness={0.65}
          />
        </RoundedBox>
      </group>

      {/* Left armrest */}
      <SeatArmrest
        position={[-0.56, 0.3, 0]}
        color={mainColor}
      />

      {/* Right armrest */}
      <SeatArmrest
        position={[0.56, 0.3, 0]}
        color={mainColor}
      />

      {/* Recliner leg support */}
      {recliner && (
        <group position={[0, 0.3, -0.72]}>
          <RoundedBox
            args={[0.82, 0.23, 0.62]}
            radius={0.11}
            smoothness={7}
            position={[0, 0, -0.04]}
          >
            <meshPhysicalMaterial
              color={cushionColor}
              roughness={0.58}
              clearcoat={0.2}
            />
          </RoundedBox>
        </group>
      )}

      {/* Seat selection indicator */}
      {selected && (
        <pointLight
          position={[0, 1.65, 0]}
          color={colors.selected}
          intensity={1.2}
          distance={1.8}
        />
      )}

      {/* Occupied seat indicator */}
      {occupied && (
        <mesh position={[0, 1.9, 0]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color="#777777" />
        </mesh>
      )}

      {/* Seat number */}
      <Text
        position={[0, 2.15, 0.15]}
        fontSize={0.13}
        color={occupied ? '#888888' : colors.label}
        anchorX="center"
        anchorY="middle"
      >
        {seatId}
      </Text>
    </group>
  )
}

function SeatRow({
  row,
  totalRows,
  seatsPerRow,
  selectedSeats,
  occupiedSeats,
  onSeatSelect,
  maxSelectable,
}) {
  const category = getCategory(row, totalRows)

  const spacing = 1.35
  const aisleWidth = 1.6

  const selected = selectedSeats || []
  const occupied = occupiedSeats || []

  return (
    <group>
      {Array.from({ length: seatsPerRow }).map((_, index) => {
        const leftHalf = Math.floor(seatsPerRow / 2)

        const adjustedIndex =
          index < leftHalf
            ? index
            : index + aisleWidth / spacing

        const x =
          (adjustedIndex - (seatsPerRow - 1) / 2) * spacing

        const seatId =
          `${String.fromCharCode(65 + row)}${String(index + 1).padStart(2, '0')}`

        const isSelected = selected.includes(seatId)
        const isOccupied = occupied.includes(seatId)

        return (
          <CinemaSeat
            key={seatId}
            position={[x, 0, 0]}
            category={category}
            seatId={seatId}
            selected={isSelected}
            occupied={isOccupied}
            onClick={(id) => {
              if (
                !selected.includes(id) &&
                selected.length >= maxSelectable
              ) {
                return
              }

              onSeatSelect?.(id)
            }}
          />
        )
      })}
    </group>
  )
}

export default function CinemaSeats({
  rows = 8,
  seatsPerRow = 12,
  selectedSeats = [],
  occupiedSeats = [],
  onSeatSelect,
  maxSelectable = 4,
}) {
  const rowSpacing = 2.05

  return (
    <group>
      {Array.from({ length: rows }).map((_, index) => (
        <group
          key={index}
          position={[
            0,
            index * 0.16,
            -5 + index * rowSpacing,
          ]}
        >
          <SeatRow
            row={index}
            totalRows={rows}
            seatsPerRow={seatsPerRow}
            selectedSeats={selectedSeats}
            occupiedSeats={occupiedSeats}
            onSeatSelect={onSeatSelect}
            maxSelectable={maxSelectable}
          />
        </group>
      ))}
    </group>
  )
}