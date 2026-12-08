import { useRef } from 'react'

import { Canvas } from '@react-three/fiber'

import {
  OrbitControls,
  Text,
} from '@react-three/drei'

// ==========================================
// MATERIALS
// ==========================================

const COLORS = {
  charcoal: '#202124',
  darkStone: '#292A2D',
  black: '#111214',
  gold: '#D6B477',
  amber: '#D69A45',
  glass: '#78909A',
  floor: '#343434',
}

// ==========================================
// ARCHITECTURAL LIGHT
// ==========================================

function ArchitecturalLights() {
  return (
    <>
      <ambientLight intensity={0.65} />

      <hemisphereLight
        skyColor="#AABBD1"
        groundColor="#28201B"
        intensity={0.7}
      />

      <directionalLight
        position={[15, 25, 15]}
        intensity={1.4}
        castShadow
      />

      {/* Entrance lighting */}

      <pointLight
        position={[0, 5, 9]}
        color="#FFCA82"
        intensity={12}
        distance={22}
      />

      <pointLight
        position={[-9, 6, 6]}
        color="#D99C55"
        intensity={5}
        distance={12}
      />

      <pointLight
        position={[9, 6, 6]}
        color="#D99C55"
        intensity={5}
        distance={12}
      />

      <pointLight
        position={[0, 9, -5]}
        color="#C99B5C"
        intensity={5}
        distance={18}
      />
    </>
  )
}

// ==========================================
// BUILDING BASE
// ==========================================

function BuildingStructure() {
  return (
    <group>

      {/* Main building */}

      <mesh
        position={[0, 5.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[26, 11, 13]} />

        <meshStandardMaterial
          color={COLORS.charcoal}
          roughness={0.82}
        />
      </mesh>

      {/* Front architectural facade */}

      <mesh
        position={[0, 6.5, 6.58]}
        castShadow
      >
        <boxGeometry args={[25.5, 9, 0.25]} />

        <meshStandardMaterial
          color={COLORS.darkStone}
          roughness={0.72}
        />
      </mesh>

      {/* Side cladding */}

      <mesh position={[-13.08, 5.5, 0]}>
        <boxGeometry args={[0.2, 11, 13]} />

        <meshStandardMaterial
          color="#17191B"
          roughness={0.85}
        />
      </mesh>

      <mesh position={[13.08, 5.5, 0]}>
        <boxGeometry args={[0.2, 11, 13]} />

        <meshStandardMaterial
          color="#17191B"
          roughness={0.85}
        />
      </mesh>

      {/* Roof slab */}

      <mesh
        position={[0, 11.1, 0]}
        castShadow
      >
        <boxGeometry args={[27, 0.45, 14]} />

        <meshStandardMaterial
          color="#141516"
          roughness={0.75}
        />
      </mesh>

    </group>
  )
}

// ==========================================
// VERTICAL ARCHITECTURAL FINS
// ==========================================

function ArchitecturalFins() {
  const fins = []

  for (let i = 0; i < 17; i++) {
    const x = -12 + i * 1.5

    fins.push(
      <group key={i} position={[x, 5.5, 6.82]}>

        {/* Main fin */}

        <mesh castShadow>
          <boxGeometry args={[0.13, 10.5, 0.35]} />

          <meshStandardMaterial
            color="#111315"
            metalness={0.55}
            roughness={0.35}
          />
        </mesh>

        {/* Warm lighting strip */}

        <mesh position={[0.08, 0, 0.19]}>
          <boxGeometry args={[0.035, 10.1, 0.035]} />

          <meshStandardMaterial
            color="#F0B76B"
            emissive="#E49A46"
            emissiveIntensity={2.2}
          />
        </mesh>

      </group>
    )
  }

  return <group>{fins}</group>
}

// ==========================================
// CENTRAL PVR SIGNAGE
// ==========================================

function CinemaSignage() {
  return (
    <group position={[0, 8.7, 7.05]}>

      {/* Sign backing */}

      <mesh castShadow>
        <boxGeometry args={[8.8, 2.1, 0.4]} />

        <meshStandardMaterial
          color="#171719"
          metalness={0.35}
          roughness={0.35}
        />
      </mesh>

      {/* Gold border */}

      <mesh position={[0, 1.04, 0.22]}>
        <boxGeometry args={[8.6, 0.035, 0.035]} />

        <meshStandardMaterial
          color={COLORS.gold}
          emissive={COLORS.gold}
          emissiveIntensity={1.5}
        />
      </mesh>

      <mesh position={[0, -1.04, 0.22]}>
        <boxGeometry args={[8.6, 0.035, 0.035]} />

        <meshStandardMaterial
          color={COLORS.gold}
          emissive={COLORS.gold}
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* PVR text */}

      <Text
        position={[0, 0.25, 0.24]}
        fontSize={1.15}
        letterSpacing={0.12}
        anchorX="center"
        anchorY="middle"
        color="#E9C989"
      >
        PVR
      </Text>

      <Text
        position={[0, -0.53, 0.24]}
        fontSize={0.34}
        letterSpacing={0.24}
        anchorX="center"
        anchorY="middle"
        color="#F3D7A3"
      >
        CINEMAS
      </Text>

    </group>
  )
}

// ==========================================
// MOVIE POSTER DISPLAYS
// ==========================================

function MovieDisplays() {
  return (
    <group>

      {[-1, 1].map((side) => (

        <group
          key={side}
          position={[side * 8.3, 6.7, 7.05]}
        >

          {/* Display frame */}

          <mesh castShadow>
            <boxGeometry args={[3.1, 5.4, 0.45]} />

            <meshStandardMaterial
              color="#090A0B"
              metalness={0.55}
              roughness={0.3}
            />
          </mesh>

          {/* Display surface */}

          <mesh position={[0, 0, 0.24]}>
            <planeGeometry args={[2.75, 5.05]} />

            <meshStandardMaterial
              color={side === -1 ? '#512E36' : '#243D4D'}
              emissive={side === -1 ? '#30151C' : '#102531'}
              emissiveIntensity={0.8}
              roughness={0.4}
            />
          </mesh>

          {/* Poster graphic */}

          <mesh position={[0, 0.55, 0.26]}>
            <planeGeometry args={[2.1, 2.5]} />

            <meshStandardMaterial
              color={side === -1 ? '#BD8052' : '#658DA0'}
              emissive={side === -1 ? '#693B23' : '#253F52'}
              emissiveIntensity={0.5}
            />
          </mesh>

          <Text
            position={[0, -1.15, 0.28]}
            fontSize={0.28}
            anchorX="center"
            color="#F5D9AA"
            letterSpacing={0.08}
          >
            NOW SHOWING
          </Text>

          {/* Display border lighting */}

          <mesh position={[0, 2.65, 0.24]}>
            <boxGeometry args={[2.8, 0.035, 0.04]} />

            <meshStandardMaterial
              color="#F3BC75"
              emissive="#D58D42"
              emissiveIntensity={2}
            />
          </mesh>

        </group>

      ))}

    </group>
  )
}

// ==========================================
// GLASS LOBBY
// ==========================================

function CinemaGlassEntrance() {
  return (
    <group position={[0, 2.6, 6.8]}>

      {/* Glass entrance background */}

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[15, 5.1, 0.15]} />

        <meshPhysicalMaterial
          color="#81969A"
          transparent
          opacity={0.3}
          roughness={0.12}
          metalness={0.15}
          transmission={0.35}
        />
      </mesh>

      {/* Glass panel divisions */}

      {[-6, -4, -2, 0, 2, 4, 6].map((x) => (

        <mesh
          key={x}
          position={[x, 0, 0.12]}
        >
          <boxGeometry args={[0.055, 5.1, 0.08]} />

          <meshStandardMaterial
            color="#B8C2C0"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>

      ))}

      {/* Entrance doors */}

      {[-0.8, 0.8].map((x) => (

        <mesh
          key={x}
          position={[x, 0, 0.2]}
        >
          <boxGeometry args={[1.5, 4.4, 0.08]} />

          <meshPhysicalMaterial
            color="#A7C1C5"
            transparent
            opacity={0.38}
            roughness={0.1}
            transmission={0.45}
          />
        </mesh>

      ))}

      {/* Lobby floor */}

      <mesh
        position={[0, -2.48, -0.5]}
        receiveShadow
      >
        <boxGeometry args={[15, 0.12, 2]} />

        <meshStandardMaterial
          color="#B6A58B"
          roughness={0.25}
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
    <group position={[0, 5.35, 8.8]}>

      {/* Main canopy */}

      <mesh
        castShadow
        receiveShadow
      >
        <boxGeometry args={[17, 0.45, 4.5]} />

        <meshStandardMaterial
          color="#191A1C"
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>

      {/* Front gold trim */}

      <mesh position={[0, -0.2, 2.2]}>
        <boxGeometry args={[17, 0.08, 0.08]} />

        <meshStandardMaterial
          color="#D5A86B"
          emissive="#C78B45"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Ceiling lights */}

      {Array.from({ length: 13 }).map((_, i) => (

        <mesh
          key={i}
          position={[-7.5 + i * 1.25, -0.24, 0.7]}
        >
          <cylinderGeometry args={[0.09, 0.09, 0.06, 12]} />

          <meshStandardMaterial
            color="#FFE3AE"
            emissive="#FFBE75"
            emissiveIntensity={3}
          />
        </mesh>

      ))}

      {/* Supporting pillars */}

      {[-7.8, 7.8].map((x) => (

        <mesh
          key={x}
          position={[x, -2.55, 1.6]}
          castShadow
        >
          <boxGeometry args={[0.35, 4.8, 0.4]} />

          <meshStandardMaterial
            color="#27282A"
            metalness={0.45}
            roughness={0.35}
          />
        </mesh>

      ))}

    </group>
  )
}

// ==========================================
// SIDE ARCHITECTURE
// ==========================================

function SideArchitecture() {
  return (
    <group>

      {/* Left side vertical panels */}

      {Array.from({ length: 8 }).map((_, i) => (

        <mesh
          key={`left-${i}`}
          position={[-13.2, 5.5, -5.3 + i * 1.5]}
        >
          <boxGeometry args={[0.12, 10.5, 0.12]} />

          <meshStandardMaterial
            color="#C18C51"
            emissive="#A66C38"
            emissiveIntensity={0.8}
          />
        </mesh>

      ))}

      {/* Right side vertical panels */}

      {Array.from({ length: 8 }).map((_, i) => (

        <mesh
          key={`right-${i}`}
          position={[13.2, 5.5, -5.3 + i * 1.5]}
        >
          <boxGeometry args={[0.12, 10.5, 0.12]} />

          <meshStandardMaterial
            color="#C18C51"
            emissive="#A66C38"
            emissiveIntensity={0.8}
          />
        </mesh>

      ))}

    </group>
  )
}

// ==========================================
// REFLECTIVE FORECOURT
// ==========================================

function Forecourt() {
  return (
    <group>

      {/* Ground */}

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.08, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />

        <meshStandardMaterial
          color="#292A2C"
          roughness={0.2}
          metalness={0.28}
        />
      </mesh>

      {/* Front tiled lines */}

      {Array.from({ length: 17 }).map((_, i) => (

        <mesh
          key={`tile-${i}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[-16 + i * 2, -0.065, 12]}
        >
          <planeGeometry args={[0.025, 30]} />

          <meshStandardMaterial
            color="#77716A"
            roughness={0.35}
          />
        </mesh>

      ))}

      {/* Metallic bollards */}

      {Array.from({ length: 12 }).map((_, i) => {

        const x = -9.5 + i * 1.72

        return (
          <group
            key={`bollard-${i}`}
            position={[x, 0, 13]}
          >

            <mesh position={[0, 0.55, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.16, 1.1, 16]} />

              <meshStandardMaterial
                color="#A7A7A5"
                metalness={0.85}
                roughness={0.22}
              />
            </mesh>

            <mesh position={[0, 1.12, 0]}>
              <cylinderGeometry args={[0.14, 0.14, 0.08, 16]} />

              <meshStandardMaterial
                color="#E2BB7E"
                emissive="#D89B55"
                emissiveIntensity={1}
              />
            </mesh>

          </group>
        )
      })}

    </group>
  )
}

// ==========================================
// CINEMA MODEL
// ==========================================

function CinemaModel() {
  return (
    <>
      <color
        attach="background"
        args={['#10141D']}
      />

      <fog
        attach="fog"
        args={['#10141D', 45, 100]}
      />

      <ArchitecturalLights />

      <BuildingStructure />

      <ArchitecturalFins />

      <CinemaSignage />

      <MovieDisplays />

      <CinemaGlassEntrance />

      <EntranceCanopy />

      <SideArchitecture />

      <Forecourt />
    </>
  )
}

// ==========================================
// CINEMA SCENE
// ==========================================

function CinemaScene() {
  const controlsRef = useRef()

  return (
    <Canvas
      shadows
      camera={{
        position: [0, 10, 34],
        fov: 42,
        near: 0.1,
        far: 200,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
      }}
    >

      <CinemaModel />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={12}
        maxDistance={65}
        minPolarAngle={0.12}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 4.5, 0]}
      />

    </Canvas>
  )
}

export default CinemaScene