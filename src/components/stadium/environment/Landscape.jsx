// ==========================================
// LANDSCAPE MATERIALS
// ==========================================

const GRASS = '#263f32'
const DARK_GRASS = '#172d25'
const LEAF_DARK = '#193c2b'
const LEAF_LIGHT = '#315b3d'
const GOLD = '#c9a96e'
const STONE = '#77736b'
const WATER = '#477b91'

// ==========================================
// REALISTIC DECORATIVE TREE
// ==========================================

function LandscapeTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>

      {/* Tree trunk */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 2.3, 10]} />
        <meshStandardMaterial
          color="#59402d"
          roughness={0.95}
        />
      </mesh>

      {/* Main branches */}
      {[
        [-0.35, 1.8, 0],
        [0.35, 1.9, 0.05],
        [0, 1.95, 0.3],
        [0, 1.9, -0.3],
      ].map((p, i) => (
        <mesh
          key={i}
          position={p}
          rotation={[0, 0, (i % 2 === 0 ? -1 : 1) * 0.5]}
        >
          <cylinderGeometry args={[0.045, 0.075, 0.9, 8]} />
          <meshStandardMaterial color="#59402d" />
        </mesh>
      ))}

      {/* Lower foliage */}
      <mesh position={[0, 2.3, 0]} castShadow>
        <icosahedronGeometry args={[0.95, 2]} />
        <meshStandardMaterial
          color={LEAF_DARK}
          roughness={0.95}
        />
      </mesh>

      {/* Middle foliage */}
      <mesh position={[-0.35, 2.8, 0.12]} castShadow>
        <icosahedronGeometry args={[0.72, 2]} />
        <meshStandardMaterial
          color={LEAF_LIGHT}
          roughness={0.95}
        />
      </mesh>

      <mesh position={[0.38, 2.75, -0.12]} castShadow>
        <icosahedronGeometry args={[0.75, 2]} />
        <meshStandardMaterial
          color={LEAF_DARK}
          roughness={0.95}
        />
      </mesh>

      {/* Upper foliage */}
      <mesh position={[0, 3.35, 0]} castShadow>
        <icosahedronGeometry args={[0.62, 2]} />
        <meshStandardMaterial
          color="#416b46"
          roughness={0.95}
        />
      </mesh>

    </group>
  )
}

// ==========================================
// DECORATIVE SHRUB
// ==========================================

function DecorativeShrub({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>

      <mesh position={[0, 0.32, 0]} castShadow>
        <icosahedronGeometry args={[0.48, 2]} />
        <meshStandardMaterial
          color="#315b3d"
          roughness={1}
        />
      </mesh>

      <mesh position={[-0.23, 0.38, 0.12]}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#416d48" />
      </mesh>

      <mesh position={[0.24, 0.4, -0.1]}>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color="#254a34" />
      </mesh>

    </group>
  )
}

// ==========================================
// STONE GARDEN BORDER
// ==========================================

function GardenBorder({ width = 6, depth = 4 }) {
  return (
    <group>

      {/* Stone foundation */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[width, 0.16, depth]} />
        <meshStandardMaterial
          color={STONE}
          roughness={0.8}
        />
      </mesh>

      {/* Grass surface */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[width - 0.22, 0.08, depth - 0.22]} />
        <meshStandardMaterial
          color={GRASS}
          roughness={1}
        />
      </mesh>

      {/* Gold decorative border */}
      {[
        [0, 0.23, -depth / 2 + 0.08, width - 0.2, 0.035],
        [0, 0.23, depth / 2 - 0.08, width - 0.2, 0.035],
      ].map(([x, y, z, w, h], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, 0.035, h]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      ))}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * (width / 2 - 0.08), 0.23, 0]}
        >
          <boxGeometry args={[0.035, 0.035, depth - 0.2]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.65}
          />
        </mesh>
      ))}

    </group>
  )
}

// ==========================================
// DECORATIVE WATER FEATURE
// ==========================================

function GardenWaterFeature({ position }) {
  return (
    <group position={position}>

      {/* Stone basin */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.85, 0.95, 0.22, 40]} />
        <meshStandardMaterial
          color="#626b70"
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>

      {/* Metallic rim */}
      <mesh position={[0, 0.24, 0]}>
        <torusGeometry args={[0.82, 0.045, 10, 40]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Water surface */}
      <mesh position={[0, 0.235, 0]}>
        <cylinderGeometry args={[0.76, 0.76, 0.025, 40]} />
        <meshPhysicalMaterial
          color={WATER}
          metalness={0.5}
          roughness={0.15}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Central feature */}
      <mesh position={[0, 0.43, 0]}>
        <cylinderGeometry args={[0.1, 0.2, 0.35, 16]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

    </group>
  )
}

// ==========================================
// GARDEN LIGHTS
// ==========================================

function GardenLight({ position }) {
  return (
    <group position={position}>

      {/* Base */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.13, 0.17, 0.24, 12]} />
        <meshStandardMaterial color="#343a43" />
      </mesh>

      {/* Light body */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.16, 12]} />
        <meshStandardMaterial
          color="#ffdfa9"
          emissive="#ffc77d"
          emissiveIntensity={2}
        />
      </mesh>

      <pointLight
        position={[0, 0.45, 0]}
        color="#ffca8b"
        intensity={8}
        distance={3.5}
      />

    </group>
  )
}

// ==========================================
// INDIVIDUAL LANDSCAPE GARDEN
// ==========================================

function LandscapeGarden({ position, rotation = 0, variant = 0 }) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
    >

      <GardenBorder />

      {/* Trees */}
      <LandscapeTree
        position={[-1.8, 0.23, -0.65]}
        scale={0.72}
      />

      <LandscapeTree
        position={[1.75, 0.23, -0.55]}
        scale={0.82}
      />

      {/* Shrubs */}
      <DecorativeShrub
        position={[-1.55, 0.23, 1.1]}
        scale={0.8}
      />

      <DecorativeShrub
        position={[1.45, 0.23, 1.05]}
        scale={0.85}
      />

      <DecorativeShrub
        position={[0, 0.23, 1.45]}
        scale={0.7}
      />

      {/* Alternate garden water feature */}
      {variant % 2 === 0 && (
        <GardenWaterFeature position={[0, 0.23, 0.35]} />
      )}

      {/* Garden lights */}
      <GardenLight position={[-2.5, 0.23, 1.3]} />
      <GardenLight position={[2.5, 0.23, 1.3]} />

    </group>
  )
}

// ==========================================
// COMPLETE LANDSCAPING SYSTEM
// ==========================================

function Landscape() {
  const gardenPositions = [
    { angle: 0, radius: 28 },
    { angle: Math.PI / 2, radius: 28 },
    { angle: Math.PI * 3 / 4, radius: 28 },
    { angle: Math.PI, radius: 28 },
    { angle: Math.PI * 5 / 4, radius: 28 },
    { angle: Math.PI * 3 / 2, radius: 28 },
    { angle: Math.PI * 7 / 4, radius: 28 },
  ]

  return (
    <group>

      {gardenPositions.map((garden, index) => (
        <LandscapeGarden
          key={index}
          position={[
            Math.cos(garden.angle) * garden.radius,
            -0.58,
            Math.sin(garden.angle) * garden.radius,
          ]}
          rotation={-garden.angle}
          variant={index}
        />
      ))}

    </group>
  )
}

export default Landscape