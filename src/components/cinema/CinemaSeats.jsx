import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

import { Text } from '@react-three/drei'

import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// ==========================================
// SEAT COLOURS
// ==========================================

const SEAT_COLORS = {
  silver: {
    body: '#73777C',
    selected: '#72D6C0',
    label: '#D8DEE3',
  },

  gold: {
    body: '#A77B48',
    selected: '#F0C878',
    label: '#F3D9A8',
  },

  recliner: {
    body: '#542638',
    selected: '#E6B5C2',
    label: '#E9CC91',
  },
}

const OCCUPIED_COLOR = '#353238'

// ==========================================
// DIMENSIONS
// ==========================================

const ROW_SPACING = 2.05
const ROW_RISE = 0.42
const SEAT_SPACING = 1.35
const AISLE_WIDTH = 1.6

// ==========================================
// CATEGORY
// ==========================================

function getCategory(row, totalRows) {
  const progress = row / totalRows

  if (progress < 0.38) return 'silver'
  if (progress < 0.75) return 'gold'

  return 'recliner'
}

// ==========================================
// GEOMETRY BUILDER
// ==========================================

function createSeatGeometry(recliner = false) {
  const parts = []

  function addRoundedBox(
    width,
    height,
    depth,
    position,
    radius = 0.08,
    rotation = [0, 0, 0]
  ) {
    const geometry = new RoundedBoxGeometry(
      width,
      height,
      depth,
      2,
      radius
    )

    const quaternion = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(...rotation)
    )

    const matrix = new THREE.Matrix4()

    matrix.compose(
      new THREE.Vector3(...position),
      quaternion,
      new THREE.Vector3(1, 1, 1)
    )

    geometry.applyMatrix4(matrix)

    parts.push(geometry)
  }

  function addCylinder(
    radiusTop,
    radiusBottom,
    height,
    position,
    segments = 8
  ) {
    const geometry = new THREE.CylinderGeometry(
      radiusTop,
      radiusBottom,
      height,
      segments
    )

    geometry.translate(...position)

    parts.push(geometry)
  }

  // Main seat base
  addRoundedBox(
    0.94, 0.28, 0.92,
    [0, 0.35, 0],
    0.11
  )

  // Sitting cushion
  addRoundedBox(
    0.91, 0.30, 0.88,
    [0, 0.53, -0.035],
    0.12
  )

  // Backrest
  addRoundedBox(
    0.94,
    recliner ? 1.28 : 1.12,
    0.30,
    [0, 1.13, 0.39],
    0.13,
    [-0.13, 0, 0]
  )

  // Backrest padding
  addRoundedBox(
    0.77,
    recliner ? 1.08 : 0.92,
    0.16,
    [0, 1.13, 0.23],
    0.11
  )

  // Headrest
  addRoundedBox(
    0.66, 0.29, 0.20,
    [0, recliner ? 1.81 : 1.66, 0.24],
    0.11
  )

  // Armrests and cup holders
  for (const side of [-1, 1]) {
    addRoundedBox(
      0.24, 0.43, 0.90,
      [side * 0.56, 0.22, 0],
      0.07
    )

    addRoundedBox(
      0.27, 0.16, 0.94,
      [side * 0.56, 0.48, -0.015],
      0.07
    )

    addCylinder(
      0.09, 0.105, 0.12,
      [side * 0.56, 0.59, -0.27],
      8
    )
  }

  // Recliner leg support
  if (recliner) {
    addRoundedBox(
      0.82, 0.23, 0.62,
      [0, 0.30, -0.76],
      0.10
    )
  }

  // IMPORTANT:
  // Convert every geometry to non-indexed geometry.
  // This ensures that mergeGeometries receives
  // compatible indexed/non-indexed attributes.

  const compatibleParts = parts.map((geometry) => {
    const converted = geometry.toNonIndexed()

    geometry.dispose()

    // Keep the same attribute structure.
    converted.deleteAttribute('tangent')

    return converted
  })

  const geometry = mergeGeometries(
    compatibleParts,
    false
  )

  compatibleParts.forEach((part) => part.dispose())

  if (!geometry) {
    throw new Error(
      'Cinema seat geometry could not be merged. Check geometry attributes.'
    )
  }

  geometry.computeVertexNormals()

  return geometry
}

// ==========================================
// SEAT RECORDS
// ==========================================

function createSeatRecords(rows, seatsPerRow) {
  const records = []

  for (let row = 0; row < rows; row++) {
    const category = getCategory(row, rows)

    for (let index = 0; index < seatsPerRow; index++) {
      const leftHalf = Math.floor(seatsPerRow / 2)

      const adjustedIndex =
        index < leftHalf
          ? index
          : index + AISLE_WIDTH / SEAT_SPACING

      const x =
        (adjustedIndex - (seatsPerRow - 1) / 2) *
        SEAT_SPACING

      const seatId =
        `${String.fromCharCode(65 + row)}${String(index + 1).padStart(2, '0')}`

      records.push({
        seatId,
        category,
        x,
        y: row * ROW_RISE,
        z: -5 + row * ROW_SPACING,
      })
    }
  }

  return records
}

// ==========================================
// INSTANCED SEATS
// ==========================================

function InstancedSeats({
  records,
  geometry,
  selectedSeats,
  occupiedSeats,
  onSeatSelect,
  maxSelectable,
  onHover,
}) {
  const meshRef = useRef()

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        roughness: 0.65,
        metalness: 0.02,
      }),
    []
  )

  const dummy = useMemo(
    () => new THREE.Object3D(),
    []
  )

  const color = useMemo(
    () => new THREE.Color(),
    []
  )

  // Position all seats
  useEffect(() => {
    if (!meshRef.current) return

    records.forEach((seat, index) => {
      dummy.position.set(
        seat.x,
        seat.y,
        seat.z
      )

      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)

      dummy.updateMatrix()

      meshRef.current.setMatrixAt(
        index,
        dummy.matrix
      )
    })

    meshRef.current.instanceMatrix.needsUpdate = true
  }, [records, dummy])

  // Update colours
  useEffect(() => {
    if (!meshRef.current) return

    records.forEach((seat, index) => {
      const isSelected = selectedSeats.includes(seat.seatId)
      const isOccupied = occupiedSeats.includes(seat.seatId)

      let hex

      if (isOccupied) {
        hex = OCCUPIED_COLOR
      } else if (isSelected) {
        hex = SEAT_COLORS[seat.category].selected
      } else {
        hex = SEAT_COLORS[seat.category].body
      }

      color.set(hex)

      meshRef.current.setColorAt(index, color)
    })

    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true
    }
  }, [
    records,
    selectedSeats,
    occupiedSeats,
    color,
  ])

  // Seat selection
  function handleClick(event) {
    event.stopPropagation()

    const seat = records[event.instanceId]

    if (!seat) return

    if (occupiedSeats.includes(seat.seatId)) return

    if (
      !selectedSeats.includes(seat.seatId) &&
      selectedSeats.length >= maxSelectable
    ) {
      return
    }

    onSeatSelect?.(seat.seatId)
  }

  // Hover
  function handlePointerMove(event) {
    event.stopPropagation()

    const seat = records[event.instanceId]

    if (seat) {
      onHover(seat)
    }
  }

  return (
    <instancedMesh
      ref={meshRef}
      args={[
        geometry,
        material,
        records.length,
      ]}
      castShadow={false}
      receiveShadow={false}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerOut={() => onHover(null)}
    />
  )
}

// ==========================================
// MAIN CINEMA SEATS
// ==========================================

export default function CinemaSeats({
  rows = 8,
  seatsPerRow = 12,
  selectedSeats = [],
  occupiedSeats = [],
  onSeatSelect,
  maxSelectable = 4,
}) {
  const [hoveredSeat, setHoveredSeat] = useState(null)

  const standardGeometry = useMemo(
    () => createSeatGeometry(false),
    []
  )

  const reclinerGeometry = useMemo(
    () => createSeatGeometry(true),
    []
  )

  const records = useMemo(
    () => createSeatRecords(rows, seatsPerRow),
    [rows, seatsPerRow]
  )

  const standardSeats = useMemo(
    () => records.filter(
      (seat) => seat.category !== 'recliner'
    ),
    [records]
  )

  const reclinerSeats = useMemo(
    () => records.filter(
      (seat) => seat.category === 'recliner'
    ),
    [records]
  )

  return (
    <group>
      <InstancedSeats
        records={standardSeats}
        geometry={standardGeometry}
        selectedSeats={selectedSeats}
        occupiedSeats={occupiedSeats}
        onSeatSelect={onSeatSelect}
        maxSelectable={maxSelectable}
        onHover={setHoveredSeat}
      />

      <InstancedSeats
        records={reclinerSeats}
        geometry={reclinerGeometry}
        selectedSeats={selectedSeats}
        occupiedSeats={occupiedSeats}
        onSeatSelect={onSeatSelect}
        maxSelectable={maxSelectable}
        onHover={setHoveredSeat}
      />

      {/* Single dynamic seat label */}
      {hoveredSeat && (
        <Text
          position={[
            hoveredSeat.x,
            hoveredSeat.y + 2.35,
            hoveredSeat.z,
          ]}
          fontSize={0.22}
          color={
            occupiedSeats.includes(hoveredSeat.seatId)
              ? '#999999'
              : SEAT_COLORS[hoveredSeat.category].label
          }
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.015}
          outlineColor="#171719"
        >
          {hoveredSeat.seatId}
        </Text>
      )}
    </group>
  )
}