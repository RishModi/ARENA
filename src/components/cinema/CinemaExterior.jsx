import { Text } from '@react-three/drei'

// ==========================================
// MATERIAL PALETTE
// ==========================================

const MAT = {
  stone: '#242426',
  stoneDark: '#171719',
  stoneLight: '#343437',
  black: '#090A0B',
  gold: '#D6B477',
  goldLight: '#F1D5A0',
  glass: '#52666B',
  metal: '#777777',
}

// ==========================================
// MAIN BUILDING STRUCTURE
// ==========================================

function MainStructure() {
  return (
    <group>

      {/* Main building volume */}

      <mesh position={[0, 6, 0]} castShadow receiveShadow>
        <boxGeometry args={[28, 12, 15]} />
        <meshStandardMaterial
          color={MAT.stoneDark}
          roughness={0.78}
        />
      </mesh>

      {/* Upper front facade */}

      <mesh position={[0, 8.2, 7.58]} castShadow>
        <boxGeometry args={[27.5, 7.5, 0.35]} />
        <meshStandardMaterial
          color={MAT.stone}
          roughness={0.72}
        />
      </mesh>

      {/* Lower front facade frame */}

      <mesh position={[0, 2.9, 7.6]}>
        <boxGeometry args={[23, 5.5, 0.3]} />
        <meshStandardMaterial
          color={MAT.black}
          roughness={0.5}
        />
      </mesh>

      {/* Upper architectural band */}

      <mesh position={[0, 4.45, 7.85]}>
        <boxGeometry args={[28, 0.35, 0.55]} />
        <meshStandardMaterial
          color="#111214"
          metalness={0.35}
          roughness={0.4}
        />
      </mesh>

      {/* Roof edge */}

      <mesh position={[0, 12.15, 0]}>
        <boxGeometry args={[29, 0.4, 16]} />
        <meshStandardMaterial
          color="#111214"
          roughness={0.7}
        />
      </mesh>

      {/* Roof overhang */}

      <mesh position={[0, 11.9, 7.7]}>
        <boxGeometry args={[29.5, 0.2, 0.8]} />
        <meshStandardMaterial
          color="#0A0A0B"
          metalness={0.35}
          roughness={0.35}
        />
      </mesh>

    </group>
  )
}

// ==========================================
// FACADE STONE PANELS
// ==========================================

function StonePanels() {
  const panels = []

  for (let i = 0; i < 13; i++) {
    const x = -12 + i * 2

    panels.push(
      <mesh
        key={i}
        position={[x, 8.1, 7.82]}
        castShadow
      >
        <boxGeometry args={[1.85, 6.8, 0.12]} />
        <meshStandardMaterial
          color={i % 2 === 0 ? '#29292B' : '#202022'}
          roughness={0.82}
        />
      </mesh>
    )
  }

  return <group>{panels}</group>
}

// ==========================================
// VERTICAL ARCHITECTURAL FINS
// ==========================================

function VerticalFins() {
  const fins = []

  for (let i = 0; i < 19; i++) {
    const x = -13 + i * 1.45

    fins.push(
      <group key={i} position={[x, 6.6, 8.05]}>

        {/* Main fin */}

        <mesh castShadow>
          <boxGeometry args={[0.2, 11.2, 0.42]} />
          <meshStandardMaterial
            color="#101113"
            metalness={0.45}
            roughness={0.4}
          />
        </mesh>

        {/* Gold edge illumination */}

        <mesh position={[0.115, 0, 0.22]}>
          <boxGeometry args={[0.035, 10.9, 0.035]} />
          <meshStandardMaterial
            color={MAT.gold}
            emissive="#B77D39"
            emissiveIntensity={1.5}
          />
        </mesh>

      </group>
    )
  }

  return <group>{fins}</group>
}

// ==========================================
// CENTRAL PVR SIGN
// ==========================================

function PVRSign() {
  return (
    <group position={[0, 9.5, 8.15]}>

      {/* Sign housing */}

      <mesh castShadow>
        <boxGeometry args={[9, 2.5, 0.55]} />
        <meshStandardMaterial
          color="#111112"
          metalness={0.35}
          roughness={0.35}
        />
      </mesh>

      {/* Gold border */}

      {[
        [0, 1.2, 0.3, 9, 0.045, 0.045],
        [0, -1.2, 0.3, 9, 0.045, 0.045],
        [-4.45, 0, 0.3, 0.045, 2.4, 0.045],
        [4.45, 0, 0.3, 0.045, 2.4, 0.045],
      ].map((item, i) => (
        <mesh
          key={i}
          position={item.slice(0, 3)}
        >
          <boxGeometry args={item.slice(3)} />
          <meshStandardMaterial
            color={MAT.gold}
            emissive="#B98A4B"
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}

      <Text
        position={[0, 0.35, 0.32]}
        fontSize={1.25}
        letterSpacing={0.14}
        anchorX="center"
        anchorY="middle"
        color="#EBD09B"
      >
        PVR
      </Text>

      <Text
        position={[0, -0.65, 0.32]}
        fontSize={0.38}
        letterSpacing={0.27}
        anchorX="center"
        anchorY="middle"
        color="#EBD09B"
      >
        CINEMAS
      </Text>

    </group>
  )
}

// ==========================================
// CINEMA POSTER DISPLAYS
// ==========================================

function PosterDisplay({ position, theme }) {
  return (
    <group position={position}>

      {/* Outer frame */}

      <mesh castShadow>
        <boxGeometry args={[3.5, 5.7, 0.5]} />
        <meshStandardMaterial
          color="#090A0B"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Illuminated poster surface */}

      <mesh position={[0, 0, 0.27]}>
        <planeGeometry args={[3.12, 5.3]} />
        <meshStandardMaterial
          color={theme}
          emissive={theme}
          emissiveIntensity={0.35}
          roughness={0.7}
        />
      </mesh>

      {/* Cinematic artwork shapes */}

      <mesh position={[0, 0.8, 0.29]}>
        <circleGeometry args={[0.95, 48]} />
        <meshStandardMaterial
          color="#D5A66D"
          emissive="#71472C"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh position={[0, -0.1, 0.3]}>
        <boxGeometry args={[1.9, 1.7, 0.02]} />
        <meshStandardMaterial
          color="#171719"
          roughness={0.8}
        />
      </mesh>

      <mesh position={[0, -1.65, 0.3]}>
        <boxGeometry args={[2.5, 0.055, 0.03]} />
        <meshStandardMaterial
          color="#F0CB8D"
          emissive="#D69B56"
          emissiveIntensity={1.4}
        />
      </mesh>

      {/* Poster frame lighting */}

      <mesh position={[0, 2.84, 0.27]}>
        <boxGeometry args={[3.25, 0.045, 0.06]} />
        <meshStandardMaterial
          color="#F0C27F"
          emissive="#D99B53"
          emissiveIntensity={2}
        />
      </mesh>

    </group>
  )
}

function MoviePosterDisplays() {
  return (
    <group>

      <PosterDisplay
        position={[-9, 8.1, 8.1]}
        theme="#512D38"
      />

      <PosterDisplay
        position={[9, 8.1, 8.1]}
        theme="#263F50"
      />

    </group>
  )
}

// ==========================================
// GLASS LOBBY
// ==========================================

function GlassLobby() {
  return (
    <group position={[0, 2.5, 7.85]}>

      {/* Glass panels */}

      {Array.from({ length: 12 }).map((_, i) => {
        const x = -10.5 + i * 1.9

        return (
          <mesh
            key={i}
            position={[x, 0, 0]}
          >
            <boxGeometry args={[1.82, 4.8, 0.08]} />

            <meshPhysicalMaterial
              color="#9BAEB0"
              transparent
              opacity={0.23}
              roughness={0.12}
              metalness={0.15}
              transmission={0.35}
            />
          </mesh>
        )
      })}

      {/* Glass mullions */}

      {Array.from({ length: 13 }).map((_, i) => (
        <mesh
          key={i}
          position={[-11.4 + i * 1.9, 0, 0.1]}
        >
          <boxGeometry args={[0.07, 5, 0.12]} />
          <meshStandardMaterial
            color="#A8A8A4"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Entrance doors */}

      {[-0.85, 0.85].map((x) => (
        <mesh
          key={x}
          position={[x, 0, 0.16]}
        >
          <boxGeometry args={[1.55, 4.3, 0.07]} />
          <meshPhysicalMaterial
            color="#A9C0C0"
            transparent
            opacity={0.3}
            roughness={0.08}
            transmission={0.45}
          />
        </mesh>
      ))}

      {/* Entrance floor */}

      <mesh position={[0, -2.48, 0.2]}>
        <boxGeometry args={[23, 0.12, 0.7]} />
        <meshStandardMaterial
          color="#B9A789"
          roughness={0.3}
        />
      </mesh>

    </group>
  )
}

// ==========================================
// ENTRANCE CANOPY
// ==========================================

function EntranceCanopy() {
  return (
    <group position={[0, 5.25, 9.4]}>

      <mesh castShadow>
        <boxGeometry args={[19, 0.35, 2.7]} />
        <meshStandardMaterial
          color="#111214"
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>

      {/* Gold front edge */}

      <mesh position={[0, -0.19, 1.32]}>
        <boxGeometry args={[19, 0.055, 0.055]} />
        <meshStandardMaterial
          color={MAT.gold}
          emissive="#C38A4B"
          emissiveIntensity={1.6}
        />
      </mesh>

      {/* Ceiling lights */}

      {Array.from({ length: 15 }).map((_, i) => (
        <mesh
          key={i}
          position={[-8.5 + i * 1.22, -0.2, 0.3]}
        >
          <cylinderGeometry args={[0.075, 0.075, 0.045, 16]} />
          <meshStandardMaterial
            color="#FFE3AE"
            emissive="#FFBD73"
            emissiveIntensity={2.5}
          />
        </mesh>
      ))}

      {/* Supporting columns */}

      {[-8.8, 8.8].map((x) => (
        <mesh
          key={x}
          position={[x, -2.6, 0.85]}
          castShadow
        >
          <boxGeometry args={[0.35, 4.8, 0.4]} />
          <meshStandardMaterial
            color="#1B1C1E"
            metalness={0.5}
            roughness={0.35}
          />
        </mesh>
      ))}

    </group>
  )
}

// ==========================================
// EXTERIOR LIGHTING DETAILS
// ==========================================

function ExteriorLighting() {
  return (
    <>
      {/* Warm entrance illumination */}

      <pointLight
        position={[0, 4, 10]}
        intensity={10}
        distance={24}
        color="#FFCA86"
      />

      <pointLight
        position={[-9, 7, 8]}
        intensity={4}
        distance={10}
        color="#D69C5B"
      />

      <pointLight
        position={[9, 7, 8]}
        intensity={4}
        distance={10}
        color="#D69C5B"
      />

      {/* Lobby glow */}

      <pointLight
        position={[0, 3, 5]}
        intensity={7}
        distance={14}
        color="#FFE0AD"
      />
    </>
  )
}

// ==========================================
// MAIN EXTERIOR
// ==========================================

export default function CinemaExterior() {
  return (
    <group>

      <MainStructure />

      <StonePanels />

      <VerticalFins />

      <PVRSign />

      <MoviePosterDisplays />

      <GlassLobby />

      <EntranceCanopy />

      <ExteriorLighting />

    </group>
  )
}