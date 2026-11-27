import { useMemo } from 'react'
import * as THREE from 'three'
import { Text } from '@react-three/drei'


// ==========================================
// SMOOTH OVAL ARCHITECTURAL WALL
// ==========================================

function createOvalWall(rx, rz, thickness, bottom, top) {
  const segments = 192
  const positions = []
  const indices = []

  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2

    const cos = Math.cos(angle)
    const sin = Math.sin(angle)

    const outerX = rx * cos
    const outerZ = rz * sin

    const innerX = (rx - thickness) * cos
    const innerZ = (rz - thickness) * sin

    positions.push(
      outerX, bottom, outerZ,
      outerX, top, outerZ,
      innerX, bottom, innerZ,
      innerX, top, innerZ
    )
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 4
    const b = (i + 1) * 4

    indices.push(
      a, b, b + 1,
      a, b + 1, a + 1
    )

    indices.push(
      a + 2, a + 3, b + 3,
      a + 2, b + 3, b + 2
    )

    indices.push(
      a + 1, b + 1, b + 3,
      a + 1, b + 3, a + 3
    )

    indices.push(
      a, a + 2, b + 2,
      a, b + 2, b
    )
  }

  const geometry = new THREE.BufferGeometry()

  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3)
  )

  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()

  return geometry
}


// ==========================================
// ARCHITECTURAL FACADE SECTION
// ==========================================

function FacadeBand({
  rx,
  rz,
  thickness,
  bottom,
  top,
  color,
  metalness = 0.2,
  roughness = 0.7,
  opacity = 1,
}) {
  const geometry = useMemo(
    () => createOvalWall(rx, rz, thickness, bottom, top),
    [rx, rz, thickness, bottom, top]
  )

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        transparent={opacity < 1}
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}


// ==========================================
// GLASS CONCOURSE MULLIONS
// ==========================================

function GlassMullions() {
  const count = 32

  return (
    <group>
      {Array.from({ length: count }, (_, index) => {
        const angle = (index / count) * Math.PI * 2

        const x = 15.56 * Math.cos(angle)
        const z = 14.91 * Math.sin(angle)

        return (
          <mesh
            key={index}
            position={[x, 2.85, z]}
            rotation={[0, angle + Math.PI / 2, 0]}
          >
            <boxGeometry args={[0.065, 1.48, 0.13]} />

            <meshStandardMaterial
              color="#777f88"
              metalness={0.85}
              roughness={0.3}
            />
          </mesh>
        )
      })}
    </group>
  )
}


// ==========================================
// ANGLED STRUCTURAL SUPPORTS
// ==========================================

function StructuralSupport({ angle }) {
  const structure = useMemo(() => {
    const start = new THREE.Vector3(
      16.0 * Math.cos(angle),
      0.35,
      15.35 * Math.sin(angle)
    )

    const end = new THREE.Vector3(
      15.35 * Math.cos(angle),
      4.8,
      14.7 * Math.sin(angle)
    )

    const direction = end.clone().sub(start)
    const midpoint = start.clone().add(end).multiplyScalar(0.5)

    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    )

    return {
      position: midpoint.toArray(),
      quaternion,
      length: direction.length(),
    }
  }, [angle])

  return (
    <mesh
      position={structure.position}
      quaternion={structure.quaternion}
      scale={[1, structure.length, 1]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[0.38, 1, 0.85]} />

      <meshStandardMaterial
        color="#8c8986"
        metalness={0.45}
        roughness={0.55}
      />
    </mesh>
  )
}


// ==========================================
// GRAND STADIUM ENTRANCE
// ==========================================

function EntrancePortal({ angle, label, main = false }) {
  const rx = 15.45
  const rz = 14.8

  const x = rx * Math.cos(angle)
  const z = rz * Math.sin(angle)

  return (
    <group
      position={[x, 0, z]}
      rotation={[0, Math.PI / 2 - angle, 0]}
    >
      {/* Entrance backdrop */}
      <mesh position={[0, 1.65, 0.12]}>
        <boxGeometry args={[5.2, 3.3, 0.3]} />

        <meshStandardMaterial
          color="#111c29"
          roughness={0.75}
        />
      </mesh>

      {/* Glass entrance doors */}
      <mesh position={[0, 1.35, 0.32]}>
        <boxGeometry args={[4.0, 2.55, 0.1]} />

        <meshStandardMaterial
          color="#203b50"
          metalness={0.65}
          roughness={0.15}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Left stone pillar */}
      <mesh position={[-2.65, 1.8, 0]}>
        <boxGeometry args={[0.55, 3.6, 0.9]} />

        <meshStandardMaterial
          color="#aaa59e"
          roughness={0.7}
        />
      </mesh>

      {/* Right stone pillar */}
      <mesh position={[2.65, 1.8, 0]}>
        <boxGeometry args={[0.55, 3.6, 0.9]} />

        <meshStandardMaterial
          color="#aaa59e"
          roughness={0.7}
        />
      </mesh>

      {/* Top architectural frame */}
      <mesh position={[0, 3.65, 0]}>
        <boxGeometry args={[5.9, 0.65, 1.05]} />

        <meshStandardMaterial
          color="#34363c"
          metalness={0.55}
          roughness={0.45}
        />
      </mesh>

      {/* Entrance canopy */}
      <mesh position={[0, 3.35, 0.9]}>
        <boxGeometry args={[7.0, 0.18, 2.1]} />

        <meshStandardMaterial
          color="#4b4c53"
          metalness={0.75}
          roughness={0.3}
        />
      </mesh>

      {/* Champagne-gold canopy detailing */}
      <mesh position={[0, 3.26, 1.95]}>
        <boxGeometry args={[7.0, 0.075, 0.12]} />

        <meshStandardMaterial
          color="#d6b77a"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Stadium name / gate signage - MATTE */}
      <Text
        position={[0, 3.72, 0.57]}
        fontSize={main ? 0.31 : 0.34}
        color="#f0d9a5"
        anchorX="center"
        anchorY="middle"
        maxWidth={5.2}
      >
        <meshBasicMaterial
          color="#f0d9a5"
          toneMapped={false}
        />
        {main ? 'ARENA INTERNATIONAL STADIUM' : label}
      </Text>

      {/* Gate number - MATTE */}
      {!main && (
        <Text
          position={[0, 2.95, 0.4]}
          fontSize={0.17}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          <meshBasicMaterial
            color="#ffffff"
            toneMapped={false}
          />
          {label}
        </Text>
      )}

      {/* Entrance steps */}
      {[0, 1, 2].map((step) => (
        <mesh
          key={step}
          position={[0, -0.1 + step * 0.06, 1.1 + step * 0.32]}
        >
          <boxGeometry args={[5.9, 0.12, 0.32]} />

          <meshStandardMaterial
            color="#77736e"
            roughness={0.85}
          />
        </mesh>
      ))}

      {/* Entrance lighting removed to prevent signage glare */}
    </group>
  )
}


// ==========================================
// MAIN STADIUM EXTERIOR
// ==========================================

function StadiumExterior() {
  return (
    <group>

      {/* FOUNDATION */}
      <FacadeBand
        rx={15.9}
        rz={15.2}
        thickness={0.9}
        bottom={-0.15}
        top={0.35}
        color="#37373b"
        roughness={0.9}
      />

      {/* LOWER CONCRETE PODIUM */}
      <FacadeBand
        rx={15.55}
        rz={14.9}
        thickness={0.65}
        bottom={0.3}
        top={1.85}
        color="#77736f"
        roughness={0.82}
      />

      {/* MIDDLE GLASS CONCOURSE */}
      <FacadeBand
        rx={15.58}
        rz={14.93}
        thickness={0.35}
        bottom={1.95}
        top={3.65}
        color="#244158"
        metalness={0.7}
        roughness={0.18}
        opacity={0.9}
      />

      {/* Glass façade frames */}
      <GlassMullions />

      {/* UPPER METALLIC CLADDING */}
      <FacadeBand
        rx={15.65}
        rz={15.0}
        thickness={0.75}
        bottom={3.75}
        top={5.0}
        color="#55545a"
        metalness={0.68}
        roughness={0.38}
      />

      {/* UPPER FACADE EDGE */}
      <FacadeBand
        rx={15.88}
        rz={15.2}
        thickness={0.65}
        bottom={4.95}
        top={5.35}
        color="#34363c"
        metalness={0.75}
        roughness={0.3}
      />

      {/* ANGLED STRUCTURAL SUPPORTS */}
      {Array.from({ length: 12 }, (_, index) => (
        <StructuralSupport
          key={index}
          angle={(index / 12) * Math.PI * 2}
        />
      ))}

      {/* CHAMPAGNE-GOLD ARCHITECTURAL ACCENT */}
      <FacadeBand
        rx={15.91}
        rz={15.23}
        thickness={0.12}
        bottom={1.82}
        top={1.94}
        color="#d6b77a"
        metalness={0.85}
        roughness={0.25}
      />

      {/* GRAND ENTRANCES */}
      <EntrancePortal
        angle={Math.PI / 4}
        label="GATE 01"
        main
      />

      <EntrancePortal
        angle={3 * Math.PI / 4}
        label="GATE 02"
      />

      <EntrancePortal
        angle={5 * Math.PI / 4}
        label="GATE 03"
      />

      <EntrancePortal
        angle={7 * Math.PI / 4}
        label="GATE 04"
      />

      {/* GROUND FOUNDATION */}
      <mesh position={[0, -0.43, 0]} receiveShadow>
        <cylinderGeometry args={[16.0, 16.0, 0.25, 160]} />

        <meshStandardMaterial
          color="#29282d"
          roughness={0.9}
        />
      </mesh>

    </group>
  )
}

export default StadiumExterior