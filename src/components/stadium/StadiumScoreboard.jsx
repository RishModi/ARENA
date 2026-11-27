import { Text } from '@react-three/drei'
import * as THREE from 'three'

const GOLD = '#c9a96e'
const DARK = '#10151c'
const WHITE = '#f4f1e9'
const MUTED = '#a8b0bb'
const GREEN = '#b8e6a0'

// ==========================================
// SCOREBOARD FRAME
// ==========================================

function ScoreboardFrame() {
  return (
    <group>
      {/* Main metallic enclosure */}
      <mesh>
        <boxGeometry args={[5.8, 2.25, 0.32]} />
        <meshStandardMaterial
          color="#252a32"
          metalness={0.85}
          roughness={0.3}
        />
      </mesh>

      {/* Gold outer border */}
      <mesh position={[0, 0, 0.17]}>
        <boxGeometry args={[5.68, 2.13, 0.035]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* LED display */}
      <mesh position={[0, 0, 0.195]}>
        <boxGeometry args={[5.55, 2.0, 0.035]} />
        <meshStandardMaterial
          color={DARK}
          emissive="#101b29"
          emissiveIntensity={0.35}
          roughness={0.3}
        />
      </mesh>

      {/* Top accent */}
      <mesh position={[0, 1.13, 0]}>
        <boxGeometry args={[5.8, 0.045, 0.38]} />
        <meshStandardMaterial
          color={GOLD}
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Bottom accent */}
      <mesh position={[0, -1.13, 0]}>
        <boxGeometry args={[5.8, 0.045, 0.38]} />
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
// SCOREBOARD CONTENT
// ==========================================

function ScoreboardContent() {
  return (
    <group position={[0, 0, 0.225]}>

      <Text
        position={[0, 0.78, 0]}
        fontSize={0.16}
        color={GOLD}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
      >
        ARENA INTERNATIONAL STADIUM
      </Text>

      <Text
        position={[-1.75, 0.43, 0]}
        fontSize={0.30}
        color={WHITE}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        INDIA
      </Text>

      <Text
        position={[0, 0.43, 0]}
        fontSize={0.18}
        color={GOLD}
        anchorX="center"
        anchorY="middle"
      >
        VS
      </Text>

      <Text
        position={[1.75, 0.43, 0]}
        fontSize={0.30}
        color={WHITE}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        AUSTRALIA
      </Text>

      <Text
        position={[-1.65, -0.08, 0]}
        fontSize={0.53}
        color={GREEN}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        186/3
      </Text>

      <Text
        position={[0.35, -0.02, 0]}
        fontSize={0.20}
        color={WHITE}
        anchorX="center"
        anchorY="middle"
      >
        32.4 OVERS
      </Text>

      <Text
        position={[1.85, -0.02, 0]}
        fontSize={0.18}
        color={GOLD}
        anchorX="center"
        anchorY="middle"
      >
        RR 5.69
      </Text>

      {/* Divider */}
      <mesh position={[0, -0.40, 0]}>
        <boxGeometry args={[5.1, 0.012, 0.008]} />
        <meshBasicMaterial color="#526071" />
      </mesh>

      <Text
        position={[-1.3, -0.67, 0]}
        fontSize={0.15}
        color={MUTED}
        anchorX="center"
        anchorY="middle"
      >
        KOHLI  64* (48)
      </Text>

      <Text
        position={[1.3, -0.67, 0]}
        fontSize={0.15}
        color={MUTED}
        anchorX="center"
        anchorY="middle"
      >
        ROHIT  42 (35)
      </Text>

    </group>
  )
}

// ==========================================
// STRUCTURAL SUPPORTS
// ==========================================

function ScoreboardSupports() {
  return (
    <group>
      {[-2.05, 2.05].map((x) => (
        <group key={x} position={[x, -1.48, 0]}>

          <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[0.13, 0.95, 0.16]} />
            <meshStandardMaterial
              color="#858990"
              metalness={0.85}
              roughness={0.3}
            />
          </mesh>

          <mesh position={[0, 0.39, 0]}>
            <boxGeometry args={[0.19, 0.07, 0.22]} />
            <meshStandardMaterial
              color={GOLD}
              metalness={0.9}
              roughness={0.25}
            />
          </mesh>

          <mesh position={[0, -0.54, 0]}>
            <boxGeometry args={[0.38, 0.09, 0.32]} />
            <meshStandardMaterial
              color="#343a43"
              metalness={0.8}
              roughness={0.35}
            />
          </mesh>

        </group>
      ))}
    </group>
  )
}

// ==========================================
// SINGLE SCOREBOARD
// ==========================================

function ScoreboardUnit({ angle }) {
  return (
    <group
      position={[
        13.0 * Math.cos(angle),
        5.15,
        13.0 * Math.sin(angle),
      ]}
      rotation={[0, -angle - Math.PI / 2, 0]}
    >
      <ScoreboardFrame />
      <ScoreboardContent />
      <ScoreboardSupports />
    </group>
  )
}

// ==========================================
// COMPLETE STADIUM SCOREBOARDS
// ==========================================

function StadiumScoreboard() {
  return (
    <group>
      {/* First scoreboard */}
      <ScoreboardUnit angle={Math.PI / 4} />

      {/* Opposite scoreboard */}
      <ScoreboardUnit angle={Math.PI * 5 / 4} />
    </group>
  )
}

export default StadiumScoreboard