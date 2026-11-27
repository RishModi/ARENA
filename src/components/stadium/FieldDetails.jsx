import { Text } from '@react-three/drei'

// ==========================================
// MATERIAL COLOURS
// ==========================================

const GOLD = '#c9a96e'
const DARK = '#171c24'
const GLASS = '#557486'
const WHITE = '#f4f1e9'

// ==========================================
// DUGOUT BENCH
// ==========================================

function DugoutBench({ position }) {
  return (
    <group position={position}>
      {/* Seat */}
      <mesh position={[0, 0.38, 0]}>
        <boxGeometry args={[1.75, 0.10, 0.42]} />
        <meshStandardMaterial
          color="#292d35"
          roughness={0.7}
        />
      </mesh>

      {/* Backrest */}
      <mesh position={[0, 0.65, -0.16]}>
        <boxGeometry args={[1.75, 0.43, 0.09]} />
        <meshStandardMaterial
          color="#343943"
          roughness={0.65}
        />
      </mesh>

      {/* Seat supports */}
      {[-0.72, 0, 0.72].map((x) => (
        <mesh key={x} position={[x, 0.19, 0]}>
          <boxGeometry args={[0.055, 0.38, 0.055]} />
          <meshStandardMaterial color={GOLD} metalness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// TEAM DUGOUT
// ==========================================

function TeamDugout({ team, accent, angle }) {
  return (
    <group
      position={[
        7.52 * Math.cos(angle),
        0,
        7.52 * Math.sin(angle),
      ]}
      rotation={[0, -angle - Math.PI / 2, 0]}
    >
      {/* Base platform */}
      <mesh position={[0, 0.10, 0]}>
        <boxGeometry args={[2.35, 0.20, 0.42]} />
        <meshStandardMaterial
          color="#252b34"
          metalness={0.65}
          roughness={0.4}
        />
      </mesh>

      {/* Front glass panel */}
      <mesh position={[0, 0.76, 0.19]}>
        <boxGeometry args={[2.28, 1.10, 0.035]} />
        <meshPhysicalMaterial
          color={GLASS}
          transparent
          opacity={0.24}
          roughness={0.12}
          metalness={0.2}
          side={2}
        />
      </mesh>

      {/* Rear glass panel */}
      <mesh position={[0, 0.76, -0.19]}>
        <boxGeometry args={[2.28, 1.10, 0.035]} />
        <meshPhysicalMaterial
          color={GLASS}
          transparent
          opacity={0.24}
          roughness={0.12}
          metalness={0.2}
          side={2}
        />
      </mesh>

      {/* Side glass panels */}
      {[-1.14, 1.14].map((x) => (
        <mesh key={x} position={[x, 0.76, 0]}>
          <boxGeometry args={[0.035, 1.10, 0.38]} />
          <meshPhysicalMaterial
            color={GLASS}
            transparent
            opacity={0.24}
            roughness={0.12}
            side={2}
          />
        </mesh>
      ))}

      {/* Metallic vertical frames */}
      {[-1.15, 0, 1.15].map((x) => (
        <mesh key={x} position={[x, 0.76, 0.20]}>
          <boxGeometry args={[0.045, 1.16, 0.045]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Roof canopy */}
      <mesh position={[0, 1.37, 0]}>
        <boxGeometry args={[2.55, 0.13, 0.68]} />
        <meshStandardMaterial
          color="#252b34"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Roof gold trim */}
      <mesh position={[0, 1.30, 0.28]}>
        <boxGeometry args={[2.55, 0.045, 0.045]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
        />
      </mesh>

      {/* Team accent strip */}
      <mesh position={[0, 1.18, 0.225]}>
        <boxGeometry args={[2.20, 0.045, 0.025]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Team name */}
      <Text
        position={[0, 0.98, 0.235]}
        fontSize={0.23}
        color={WHITE}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        letterSpacing={0.08}
      >
        {team}
      </Text>

      {/* Player bench */}
      <DugoutBench position={[0, 0, -0.01]} />

      {/* Interior floor lighting */}
      <pointLight
        position={[0, 1.05, 0]}
        color={accent}
        intensity={0.45}
        distance={2.5}
      />
    </group>
  )
}

// ==========================================
// ADVERTISING BOARD
// ==========================================

function AdvertisingBoard({ angle, label }) {
  return (
    <group
      position={[
        7.28 * Math.cos(angle),
        0.32,
        7.28 * Math.sin(angle),
      ]}
      rotation={[0, -angle - Math.PI / 2, 0]}
    >
      {/* Main board */}
      <mesh>
        <boxGeometry args={[0.78, 0.52, 0.11]} />
        <meshStandardMaterial
          color={DARK}
          metalness={0.75}
          roughness={0.3}
        />
      </mesh>

      {/* LED front surface */}
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[0.73, 0.46, 0.012]} />
        <meshStandardMaterial
          color="#172331"
          emissive="#263e53"
          emissiveIntensity={0.65}
          roughness={0.4}
        />
      </mesh>

      {/* Gold top and bottom trim */}
      {[0.25, -0.25].map((y) => (
        <mesh key={y} position={[0, y, 0.065]}>
          <boxGeometry args={[0.78, 0.025, 0.025]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Sponsor lettering */}
      <Text
        position={[0, 0, 0.075]}
        fontSize={0.15}
        color={WHITE}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        letterSpacing={0.04}
      >
        {label}
      </Text>
    </group>
  )
}

// ==========================================
// COMPLETE FIELD DETAILS
// ==========================================

function FieldDetails() {
  const sponsorNames = [
    'ARENA',
    'NOVA',
    'VOLT',
    'AURORA',
    'ARENA',
    'NOVA',
    'VOLT',
    'AURORA',
  ]

  const advertisingBoards = Array.from(
    { length: 48 },
    (_, index) => {
      const angle = (index / 48) * Math.PI * 2

      return {
        angle,
        label: sponsorNames[index % sponsorNames.length],
      }
    }
  ).filter(({ angle }) => {
    // Leave clear space around both dugouts.
    const distanceFromFirst = Math.abs(
      Math.atan2(Math.sin(angle), Math.cos(angle))
    )

    const distanceFromSecond = Math.abs(
      Math.atan2(Math.sin(angle - Math.PI), Math.cos(angle - Math.PI))
    )

    return (
      distanceFromFirst > 0.22 &&
      distanceFromSecond > 0.22
    )
  })

  return (
    <group>
      {/* INDIA DUGOUT */}
      <TeamDugout
        team="INDIA"
        accent="#e6a34b"
        angle={0}
      />

      {/* AUSTRALIA DUGOUT */}
      <TeamDugout
        team="AUSTRALIA"
        accent="#d6c14d"
        angle={Math.PI}
      />

      {/* BOUNDARY ADVERTISING */}
      {advertisingBoards.map((board, index) => (
        <AdvertisingBoard
          key={index}
          angle={board.angle}
          label={board.label}
        />
      ))}
    </group>
  )
}

export default FieldDetails