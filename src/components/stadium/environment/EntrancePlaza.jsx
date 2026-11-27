import { Text } from '@react-three/drei'

// ==========================================
// MATERIAL PALETTE
// ==========================================

const STONE = '#77736b'
const LIGHT_STONE = '#a39b8c'
const DARK_STONE = '#343942'
const GOLD = '#c9a96e'
const WATER = '#527f91'

// ==========================================
// PLAZA FLOOR
// ==========================================

function PlazaFloor() {
  return (
    <group>
      {/* Main stone platform */}
      <mesh position={[0, 0.09, 0]} receiveShadow>
        <boxGeometry args={[12, 0.18, 8]} />
        <meshStandardMaterial
          color={STONE}
          roughness={0.72}
        />
      </mesh>

      {/* Central decorative flooring */}
      <mesh position={[0, 0.19, 0]}>
        <boxGeometry args={[8.8, 0.025, 5.8]} />
        <meshStandardMaterial
          color={DARK_STONE}
          roughness={0.65}
        />
      </mesh>

      {/* Geometric gold floor borders */}
      {[ -5.5, 5.5 ].map((x) => (
        <mesh key={x} position={[x, 0.20, 0]}>
          <boxGeometry args={[0.045, 0.025, 7.3]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      ))}

      {[ -3.5, 3.5 ].map((z) => (
        <mesh key={z} position={[0, 0.20, z]}>
          <boxGeometry args={[11, 0.025, 0.045]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// DECORATIVE FLOOR PATTERNS
// ==========================================

function FloorPatterns() {
  return (
    <group position={[0, 0.215, 0]}>
      {/* Central geometric design */}
      <mesh>
        <ringGeometry args={[1.35, 1.42, 4]} />
        <meshBasicMaterial color={GOLD} />
      </mesh>

      <mesh rotation={[0, Math.PI / 4, 0]}>
        <ringGeometry args={[1.8, 1.85, 4]} />
        <meshBasicMaterial color={LIGHT_STONE} />
      </mesh>

      {/* Decorative floor lights */}
      {[
        [-5, -3],
        [5, -3],
        [-5, 3],
        [5, 3],
      ].map(([x, z], index) => (
        <mesh
          key={index}
          position={[x, 0, z]}
        >
          <boxGeometry args={[0.22, 0.035, 0.22]} />
          <meshStandardMaterial
            color="#ffe0a3"
            emissive="#ffbd65"
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// GRAND ARENA SIGNAGE
// ==========================================

function ArenaEntranceSign() {
  return (
    <group position={[0, 1.65, 3.05]}>
      {/* Main metallic structure */}
      <mesh>
        <boxGeometry args={[8.2, 1.55, 0.25]} />
        <meshStandardMaterial
          color="#171c24"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Gold border */}
      {[ -0.73, 0.73 ].map((y) => (
        <mesh key={y} position={[0, y, 0.14]}>
          <boxGeometry args={[8.05, 0.035, 0.035]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Main ARENA lettering */}
      <Text
        position={[0, 0.18, 0.15]}
        fontSize={0.62}
        letterSpacing={0.16}
        color="#e6c98e"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.012}
        outlineColor="#1b1a17"
      >
        ARENA
      </Text>

      {/* Subtitle */}
      <Text
        position={[0, -0.36, 0.15]}
        fontSize={0.19}
        letterSpacing={0.18}
        color="#e8e4dc"
        anchorX="center"
        anchorY="middle"
      >
        INTERNATIONAL STADIUM
      </Text>

      <pointLight
        position={[0, 0, 0.7]}
        color="#ffca82"
        intensity={35}
        distance={9}
      />
    </group>
  )
}

// ==========================================
// DECORATIVE WATER FOUNTAIN
// ==========================================

function WaterFountain({ position }) {
  return (
    <group position={position}>
      {/* Outer basin */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[1.15, 1.25, 0.35, 48]} />
        <meshStandardMaterial
          color="#555d65"
          metalness={0.55}
          roughness={0.3}
        />
      </mesh>

      {/* Gold basin rim */}
      <mesh position={[0, 0.44, 0]}>
        <torusGeometry args={[1.12, 0.055, 12, 48]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.75}
          roughness={0.25}
        />
      </mesh>

      {/* Water surface */}
      <mesh position={[0, 0.43, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.025, 48]} />
        <meshPhysicalMaterial
          color={WATER}
          metalness={0.35}
          roughness={0.12}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Central fountain structure */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.18, 0.32, 0.4, 20]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Upper water feature */}
      <mesh position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.42, 0.18, 0.12, 32]} />
        <meshStandardMaterial
          color="#8da6af"
          metalness={0.55}
          roughness={0.2}
        />
      </mesh>

      {/* Fountain lighting */}
      <pointLight
        position={[0, 0.75, 0]}
        color="#8dc9e5"
        intensity={12}
        distance={4}
      />
    </group>
  )
}

// ==========================================
// WALKWAY CONNECTION
// ==========================================

function EntranceWalkway() {
  return (
    <group position={[0, 0, 5.4]}>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[3.5, 0.16, 5.2]} />
        <meshStandardMaterial
          color="#89857d"
          roughness={0.8}
        />
      </mesh>

      {/* Walkway borders */}
      {[-1.65, 1.65].map((x) => (
        <mesh
          key={x}
          position={[x, 0.17, 0]}
        >
          <boxGeometry args={[0.055, 0.025, 5.2]} />
          <meshStandardMaterial color={GOLD} />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// PLAZA LIGHTING
// ==========================================

function PlazaLight({ position }) {
  return (
    <group position={position}>
      {/* Light base */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.3, 16]} />
        <meshStandardMaterial color="#343941" />
      </mesh>

      {/* Light column */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.045, 0.065, 2.5, 12]} />
        <meshStandardMaterial
          color="#77716a"
          metalness={0.75}
        />
      </mesh>

      {/* Light fixture */}
      <mesh position={[0, 2.7, 0]}>
        <boxGeometry args={[0.42, 0.13, 0.42]} />
        <meshStandardMaterial
          color="#ffe0aa"
          emissive="#ffbd70"
          emissiveIntensity={2}
        />
      </mesh>

      <pointLight
        position={[0, 2.55, 0]}
        color="#ffce91"
        intensity={22}
        distance={7}
      />
    </group>
  )
}

// ==========================================
// COMPLETE ENTRANCE PLAZA
// ==========================================

function EntrancePlaza() {
  return (
    <group
      position={[
        27 * Math.cos(Math.PI / 4),
        -0.58,
        27 * Math.sin(Math.PI / 4),
      ]}
      rotation={[0, -Math.PI / 4 - Math.PI / 2, 0]}
    >
      {/* Flooring */}
      <PlazaFloor />
      <FloorPatterns />

      {/* Main entrance branding */}
      <ArenaEntranceSign />

      {/* Water fountains */}
      <WaterFountain position={[-3.9, 0, -1.2]} />
      <WaterFountain position={[3.9, 0, -1.2]} />

      {/* Pedestrian walkway */}
      <EntranceWalkway />

      {/* Decorative lights */}
      <PlazaLight position={[-5.1, 0, -2.7]} />
      <PlazaLight position={[5.1, 0, -2.7]} />
    </group>
  )
}

export default EntrancePlaza