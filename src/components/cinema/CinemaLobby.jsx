import { Text, RoundedBox } from '@react-three/drei'

const COLORS = {
  burgundy: '#51252F',
  burgundyDark: '#321820',
  beige: '#D8C5A6',
  gold: '#D6B477',
  goldLight: '#F1D5A0',
  black: '#171719',
  glass: '#52666B',
  white: '#F5EFE5',
}

// ==========================================
// MAIN LOBBY STRUCTURE
// ==========================================

function LobbyStructure() {
  return (
    <group>
      {/* Floor */}
      <mesh
        position={[0, -0.15, 0]}
        receiveShadow
      >
        <boxGeometry args={[32, 0.3, 26]} />
        <meshStandardMaterial
          color="#77716B"
          roughness={0.22}
          metalness={0.2}
        />
      </mesh>

      {/* Rear wall */}
      <mesh position={[0, 5, -12]}>
        <boxGeometry args={[32, 10, 0.5]} />
        <meshStandardMaterial color={COLORS.burgundyDark} />
      </mesh>

      {/* Side walls */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 15.8, 5, 0]}
        >
          <boxGeometry args={[0.5, 10, 24]} />
          <meshStandardMaterial color={COLORS.beige} />
        </mesh>
      ))}

      {/* Decorative rear wall panels */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh
          key={i}
          position={[-12 + i * 4, 5, -11.68]}
        >
          <boxGeometry args={[0.08, 8, 0.08]} />
          <meshStandardMaterial
            color={COLORS.gold}
            metalness={0.8}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// CEILING
// ==========================================

function LobbyCeiling() {
  return (
    <group>
      <mesh position={[0, 10, 0]}>
        <boxGeometry args={[32, 0.4, 26]} />
        <meshStandardMaterial color="#292426" />
      </mesh>

      {/* Ceiling gold strips */}
      {[-10, -5, 0, 5, 10].map((x) => (
        <mesh
          key={x}
          position={[x, 9.76, 0]}
        >
          <boxGeometry args={[0.07, 0.04, 22]} />
          <meshStandardMaterial
            color={COLORS.goldLight}
            emissive={COLORS.gold}
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}

      {/* Ceiling lights */}
      {[-10, -5, 0, 5, 10].map((x) => (
        <pointLight
          key={x}
          position={[x, 9.2, 0]}
          color="#FFE0B5"
          intensity={1.5}
          distance={13}
        />
      ))}
    </group>
  )
}

// ==========================================
// PREMIUM TICKET COUNTER
// ==========================================

function TicketCounter() {
  return (
    <group position={[0, 0, -6]}>

      {/* Counter base */}
      <RoundedBox
        args={[14, 1.5, 2.2]}
        radius={0.18}
        smoothness={5}
        position={[0, 1, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={COLORS.burgundy}
          roughness={0.3}
          metalness={0.35}
        />
      </RoundedBox>

      {/* Countertop */}
      <RoundedBox
        args={[14.3, 0.22, 2.35]}
        radius={0.1}
        smoothness={4}
        position={[0, 1.85, 0]}
      >
        <meshStandardMaterial
          color={COLORS.beige}
          roughness={0.2}
          metalness={0.25}
        />
      </RoundedBox>

      {/* Gold front strip */}
      <mesh position={[0, 1.1, 1.12]}>
        <boxGeometry args={[13.6, 0.09, 0.05]} />
        <meshStandardMaterial
          color={COLORS.goldLight}
          emissive={COLORS.gold}
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Counter label */}
      <Text
        position={[0, 1.35, 1.16]}
        fontSize={0.4}
        color={COLORS.goldLight}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.15}
      >
        TICKETS & EXPERIENCE
      </Text>

      {/* Digital terminals */}
      {[-4.5, -1.5, 1.5, 4.5].map((x) => (
        <group key={x} position={[x, 2.5, -0.25]}>
          <mesh>
            <boxGeometry args={[1.3, 0.8, 0.12]} />
            <meshStandardMaterial
              color="#111A20"
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>

          <mesh position={[0, 0, 0.07]}>
            <boxGeometry args={[1.12, 0.62, 0.025]} />
            <meshStandardMaterial
              color="#263E4B"
              emissive="#183342"
              emissiveIntensity={0.8}
            />
          </mesh>

          <mesh position={[0, -0.48, -0.05]}>
            <boxGeometry args={[0.15, 0.3, 0.15]} />
            <meshStandardMaterial color={COLORS.gold} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// ==========================================
// LOBBY LIGHTING
// ==========================================

function LobbyLighting() {
  return (
    <group>
      <ambientLight intensity={0.7} />

      <pointLight
        position={[0, 7, 2]}
        color="#FFD8A4"
        intensity={3}
        distance={25}
      />

      <pointLight
        position={[0, 5, -10]}
        color="#E4B5A0"
        intensity={2}
        distance={15}
      />
    </group>
  )
}

// ==========================================
// FINAL CINEMA LOBBY
// ==========================================

export default function CinemaLobby() {
  return (
    <group>
      <LobbyStructure />
      <LobbyCeiling />
      <TicketCounter />
      <LobbyLighting />
    </group>
  )
}