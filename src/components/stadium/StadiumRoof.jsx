import { useMemo } from 'react'
import * as THREE from 'three'


// ==========================================
// ROOF PANEL GEOMETRY
// ==========================================

function createRoofPanel({ startAngle, endAngle }) {
  const positions = []

  const angularSegments = 12
  const radialSegments = 5

  // Shorter canopy: leaves the VIP seats exposed.
  const innerRx = 13.5
  const innerRz = 13.5

  const outerRx = 15.95
  const outerRz = 15.30

  const innerY = 6.05
  const outerY = 5.55

  const thickness = 0.20

  function point(t, angle, offset = 0) {
    const rx = innerRx + (outerRx - innerRx) * t
    const rz = innerRz + (outerRz - innerRz) * t

    const y = innerY + (outerY - innerY) * t - offset

    return [
      rx * Math.cos(angle),
      y,
      rz * Math.sin(angle),
    ]
  }

  function addQuad(a, b, c, d) {
    positions.push(
      ...a, ...b, ...c,
      ...a, ...c, ...d
    )
  }

  for (let i = 0; i < angularSegments; i++) {
    const a1 =
      startAngle +
      (endAngle - startAngle) * i / angularSegments

    const a2 =
      startAngle +
      (endAngle - startAngle) * (i + 1) / angularSegments

    for (let j = 0; j < radialSegments; j++) {
      const t1 = j / radialSegments
      const t2 = (j + 1) / radialSegments

      const p00 = point(t1, a1)
      const p01 = point(t1, a2)
      const p11 = point(t2, a2)
      const p10 = point(t2, a1)

      const b00 = point(t1, a1, thickness)
      const b01 = point(t1, a2, thickness)
      const b11 = point(t2, a2, thickness)
      const b10 = point(t2, a1, thickness)

      // Top surface
      addQuad(p00, p01, p11, p10)

      // Underside
      addQuad(b00, b10, b11, b01)

      // Outer edge
      if (j === radialSegments - 1) {
        addQuad(p10, p11, b11, b10)
      }

      // Inner edge
      if (j === 0) {
        addQuad(p00, b00, b01, p01)
      }

      // Side edges
      if (i === 0) {
        addQuad(p00, p10, b10, b00)
      }

      if (i === angularSegments - 1) {
        addQuad(p01, b01, b11, p11)
      }
    }
  }

  const geometry = new THREE.BufferGeometry()

  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3)
  )

  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()

  return geometry
}


// ==========================================
// ROOF PANELS
// ==========================================

function RoofPanel({ index, startAngle, endAngle }) {
  const geometry = useMemo(
    () => createRoofPanel({ startAngle, endAngle }),
    [startAngle, endAngle]
  )

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={index % 2 === 0 ? '#50545d' : '#424750'}
        metalness={0.72}
        roughness={0.36}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}


// ==========================================
// PRIMARY STRUCTURAL BEAMS
// ==========================================

function RoofBeam({ angle }) {
  const beam = useMemo(() => {
    const start = new THREE.Vector3(
      13.5 * Math.cos(angle),
      5.95,
      13.5 * Math.sin(angle)
    )

    const end = new THREE.Vector3(
      15.35 * Math.cos(angle),
      5.15,
      14.7 * Math.sin(angle)
    )

    const direction = end.clone().sub(start)

    const midpoint = start.clone().add(end).multiplyScalar(0.5)

    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    )

    return {
      position: midpoint,
      quaternion,
      length: direction.length(),
    }
  }, [angle])

  return (
    <mesh
      position={beam.position}
      quaternion={beam.quaternion}
    >
      <cylinderGeometry
        args={[0.12, 0.18, beam.length, 12]}
      />

      <meshStandardMaterial
        color="#92949a"
        metalness={0.82}
        roughness={0.32}
      />
    </mesh>
  )
}


// ==========================================
// SECONDARY GOLD SUPPORTS
// ==========================================

function RoofStrut({ angle }) {
  const strut = useMemo(() => {
    const start = new THREE.Vector3(
      14.15 * Math.cos(angle),
      5.78,
      14.15 * Math.sin(angle)
    )

    const end = new THREE.Vector3(
      15.35 * Math.cos(angle),
      5.18,
      14.7 * Math.sin(angle)
    )

    const direction = end.clone().sub(start)

    const midpoint = start.clone().add(end).multiplyScalar(0.5)

    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    )

    return {
      position: midpoint,
      quaternion,
      length: direction.length(),
    }
  }, [angle])

  return (
    <mesh
      position={strut.position}
      quaternion={strut.quaternion}
    >
      <cylinderGeometry
        args={[0.045, 0.065, strut.length, 8]}
      />

      <meshStandardMaterial
        color="#d0b77f"
        metalness={0.85}
        roughness={0.3}
      />
    </mesh>
  )
}


// ==========================================
// STADIUM ROOF
// ==========================================

function StadiumRoof() {
  const sections = 16
  const structuralBeams = 12

  return (
    <group>

      {/* Shortened outer roof canopy */}
      {Array.from({ length: sections }, (_, index) => {
        const sectionAngle = (Math.PI * 2) / sections

        const gap = 0.002

        return (
          <RoofPanel
            key={`panel-${index}`}
            index={index}
            startAngle={index * sectionAngle + gap / 2}
            endAngle={(index + 1) * sectionAngle - gap / 2}
          />
        )
      })}


      {/* Primary structural beams */}
      {Array.from({ length: structuralBeams }, (_, index) => (
        <RoofBeam
          key={`beam-${index}`}
          angle={(index / structuralBeams) * Math.PI * 2}
        />
      ))}


      {/* Secondary gold detailing */}
      {Array.from({ length: structuralBeams }, (_, index) => (
        <RoofStrut
          key={`strut-${index}`}
          angle={(index / structuralBeams) * Math.PI * 2}
        />
      ))}

    </group>
  )
}

export default StadiumRoof