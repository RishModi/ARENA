import * as THREE from 'three'

const GOLD = '#c9a96e'
const DARK = '#17191f'
const GLASS = '#476174'

// ==========================================
// LOUNGE FURNITURE
// ==========================================

function LoungeSofa({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.25, 0.32, 0.58]} />
        <meshStandardMaterial
          color="#34313a"
          roughness={0.82}
        />
      </mesh>

      <mesh position={[0, 0.53, -0.22]}>
        <boxGeometry args={[1.25, 0.52, 0.16]} />
        <meshStandardMaterial
          color="#51434a"
          roughness={0.9}
        />
      </mesh>

      <mesh position={[-0.57, 0.39, 0]}>
        <boxGeometry args={[0.12, 0.34, 0.58]} />
        <meshStandardMaterial color="#51434a" />
      </mesh>

      <mesh position={[0.57, 0.39, 0]}>
        <boxGeometry args={[0.12, 0.34, 0.58]} />
        <meshStandardMaterial color="#51434a" />
      </mesh>

      <mesh position={[0, 0.055, 0]}>
        <boxGeometry args={[1.28, 0.055, 0.60]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.75}
          roughness={0.32}
        />
      </mesh>
    </group>
  )
}

function LoungeTable() {
  return (
    <group>
      <mesh position={[0, 0.40, 0]}>
        <boxGeometry args={[0.85, 0.07, 0.48]} />
        <meshStandardMaterial
          color="#343238"
          metalness={0.35}
          roughness={0.25}
        />
      </mesh>

      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, 0.20, 0]}>
          <boxGeometry args={[0.045, 0.38, 0.045]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// GLASS HOSPITALITY SUITE
// ==========================================

function HospitalitySuite({ angle, number }) {
  const width = 4.25
  const depth = 1.36

  const floorY = 2.02
  const ceilingY = 3.72

  const centerRadius = 14.15

  return (
    <group
      position={[
        centerRadius * Math.cos(angle),
        1.75,
        centerRadius * Math.sin(angle),
      ]}
      rotation={[0, -angle - Math.PI / 2, 0]}
    >
      {/* FLOOR PLATFORM */}

      <mesh position={[0, floorY, 0]}>
        <boxGeometry args={[width, 0.16, depth]} />
        <meshStandardMaterial
          color="#39383d"
          roughness={0.72}
        />
      </mesh>

      <mesh position={[0, floorY - 0.09, 0]}>
        <boxGeometry args={[width + 0.08, 0.045, depth + 0.08]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* REAR WALL */}

      <mesh position={[0, 2.86, -depth / 2]}>
        <boxGeometry args={[width, 1.52, 0.12]} />
        <meshStandardMaterial
          color={DARK}
          roughness={0.68}
        />
      </mesh>

      {[-1.55, -0.52, 0.52, 1.55].map((x) => (
        <mesh
          key={x}
          position={[x, 2.86, -depth / 2 + 0.075]}
        >
          <boxGeometry args={[0.035, 1.15, 0.025]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* SIDE WALLS */}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * (width / 2), 2.86, 0]}
        >
          <boxGeometry args={[0.12, 1.52, depth]} />
          <meshStandardMaterial
            color="#252932"
            roughness={0.65}
          />
        </mesh>
      ))}

      {/* CEILING */}

      <mesh position={[0, ceilingY, 0]}>
        <boxGeometry args={[width, 0.14, depth]} />
        <meshStandardMaterial
          color="#282a30"
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      <mesh position={[0, ceilingY - 0.09, depth / 2]}>
        <boxGeometry args={[width, 0.045, 0.07]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* FRONT GLASS WALL */}

      <mesh position={[0, 2.86, depth / 2]}>
        <boxGeometry args={[width - 0.12, 1.42, 0.055]} />
        <meshPhysicalMaterial
          color={GLASS}
          metalness={0.35}
          roughness={0.12}
          transparent
          opacity={0.28}
          transmission={0.35}
          thickness={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* GOLD FRAME */}

      {[-1, 1].map((side) => (
        <mesh
          key={`frame-${side}`}
          position={[
            side * (width / 2 - 0.06),
            2.86,
            depth / 2 + 0.035,
          ]}
        >
          <boxGeometry args={[0.10, 1.55, 0.10]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.88}
            roughness={0.24}
          />
        </mesh>
      ))}

      {/* GLASS VERTICAL DIVISIONS */}

      {[-1.05, 0, 1.05].map((x) => (
        <mesh
          key={`mullion-${x}`}
          position={[x, 2.86, depth / 2 + 0.04]}
        >
          <boxGeometry args={[0.035, 1.42, 0.07]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.82}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* HORIZONTAL FRAMING */}

      {[2.14, 3.58].map((y) => (
        <mesh
          key={`horizontal-${y}`}
          position={[0, y, depth / 2 + 0.035]}
        >
          <boxGeometry args={[width, 0.065, 0.09]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.85}
            roughness={0.28}
          />
        </mesh>
      ))}

      {/* LOUNGE INTERIOR */}

      <LoungeSofa position={[-1.15, 2.10, -0.24]} />
      <LoungeSofa position={[1.15, 2.10, -0.24]} />

      <LoungeTable />

      {/* INTERIOR LIGHTING */}

      <pointLight
        position={[0, 3.25, 0]}
        color="#ffcf91"
        intensity={1.1}
        distance={4.5}
        decay={2}
      />

      <mesh position={[0, 3.63, 0]}>
        <boxGeometry args={[2.8, 0.025, 0.045]} />
        <meshBasicMaterial
          color="#ffd9a1"
          toneMapped={false}
        />
      </mesh>

      {/* SUITE IDENTIFICATION PLAQUE */}

      <mesh position={[0, 3.79, -depth / 2 + 0.08]}>
        <boxGeometry args={[0.75, 0.055, 0.035]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>
    </group>
  )
}

// ==========================================
// VIP HOSPITALITY COMPLEX
// ==========================================

function VIPHospitality() {
  const suites = [
    { angle: 0, number: 1 },
    { angle: Math.PI / 2, number: 2 },
    { angle: Math.PI, number: 3 },
    { angle: (Math.PI * 3) / 2, number: 4 },
  ]

  return (
    <group>
      {suites.map((suite) => (
        <HospitalitySuite
          key={suite.number}
          angle={suite.angle}
          number={suite.number}
        />
      ))}
    </group>
  )
}

export default VIPHospitality