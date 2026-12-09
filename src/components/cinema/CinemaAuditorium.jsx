import {
  RoundedBox,
  Text,
} from '@react-three/drei'

import CinemaScreen from './CinemaScreen'
import CinemaSeats from './CinemaSeats'

// ==========================================
// COLOUR PALETTE
// ==========================================

const COLORS = {
  burgundy: '#542638',
  burgundyDark: '#321923',
  burgundyLight: '#754354',

  gold: '#D9B779',
  champagne: '#E9CC91',

  beige: '#C9B69A',
  cream: '#E7D7BD',

  floor: '#29272A',
  floorLight: '#454047',

  black: '#171719',
}

// ==========================================
// SEATING DIMENSIONS
// Must match CinemaSeats.jsx
// ==========================================

const ROW_SPACING = 2.05
const ROW_RISE = 0.42

// ==========================================
// MAIN FLOOR
// ==========================================

function AuditoriumFloor() {
  return (
    <group>
      <mesh position={[0, -0.35, 1]}>
        <boxGeometry args={[29, 0.7, 36]} />

        <meshStandardMaterial
          color={COLORS.floor}
          roughness={0.4}
          metalness={0.12}
        />
      </mesh>

      {/* Front stage platform */}
      <RoundedBox
        args={[23, 0.65, 3.2]}
        radius={0.16}
        smoothness={3}
        position={[0, 0.05, -12]}
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          roughness={0.55}
        />
      </RoundedBox>

      {/* Gold trim */}
      <mesh position={[0, 0.39, -10.4]}>
        <boxGeometry args={[22.8, 0.055, 0.07]} />

        <meshStandardMaterial
          color={COLORS.gold}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}

// ==========================================
// SIDE WALLS
// ==========================================

function AcousticWall({ side }) {
  const x = side * 14

  return (
    <group position={[x, 7, 1]}>
      <RoundedBox
        args={[0.65, 14, 34]}
        radius={0.12}
        smoothness={3}
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          roughness={0.9}
        />
      </RoundedBox>

      {/* Acoustic panels */}
      {Array.from({ length: 9 }).map((_, index) => (
        <group
          key={index}
          position={[
            -side * 0.36,
            0,
            -14 + index * 3.7,
          ]}
        >
          <RoundedBox
            args={[0.12, 8.2, 1.9]}
            radius={0.055}
            smoothness={2}
          >
            <meshStandardMaterial
              color={
                index % 2 === 0
                  ? COLORS.burgundy
                  : COLORS.burgundyLight
              }
              roughness={0.9}
            />
          </RoundedBox>

          <mesh position={[-side * 0.075, 0, -0.95]}>
            <boxGeometry args={[0.045, 8.2, 0.035]} />

            <meshStandardMaterial
              color={COLORS.gold}
              metalness={0.65}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}

      {/* Lower gold trim */}
      <mesh position={[-side * 0.36, -5.9, 0]}>
        <boxGeometry args={[0.12, 0.12, 34]} />

        <meshStandardMaterial
          color={COLORS.gold}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Emissive side lighting instead of point lights */}
      {[-12, -5, 2, 9, 14].map((z, index) => (
        <mesh
          key={index}
          position={[-side * 0.65, -2.8, z]}
        >
          <boxGeometry args={[0.035, 0.12, 0.55]} />

          <meshStandardMaterial
            color={COLORS.champagne}
            emissive={COLORS.champagne}
            emissiveIntensity={1.2}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// REAR WALL
// ==========================================

function RearWall() {
  return (
    <group position={[0, 7, 18]}>
      <RoundedBox
        args={[28, 14, 0.7]}
        radius={0.12}
        smoothness={3}
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          roughness={0.9}
        />
      </RoundedBox>

      <RoundedBox
        args={[12, 7, 0.18]}
        radius={0.12}
        smoothness={3}
        position={[0, 0, -0.46]}
      >
        <meshStandardMaterial
          color={COLORS.burgundy}
          roughness={0.75}
        />
      </RoundedBox>

      <Text
        position={[0, 0, -0.55]}
        fontSize={0.85}
        color={COLORS.champagne}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
      >
        THE CINEMA EXPERIENCE
      </Text>

      {[-10, -7, 7, 10].map((x) => (
        <mesh
          key={x}
          position={[x, 0, -0.42]}
        >
          <boxGeometry args={[0.07, 10, 0.08]} />

          <meshStandardMaterial
            color={COLORS.gold}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// CEILING
// ==========================================

function AuditoriumCeiling() {
  return (
    <group>
      <mesh position={[0, 14.5, 1]}>
        <boxGeometry args={[29, 0.7, 36]} />

        <meshStandardMaterial
          color="#211D22"
          roughness={0.9}
        />
      </mesh>

      {/* Gold ceiling strips */}
      {[-10, -6, -2, 2, 6, 10].map((x) => (
        <mesh
          key={x}
          position={[x, 14.08, 1]}
        >
          <boxGeometry args={[0.055, 0.045, 32]} />

          <meshStandardMaterial
            color={COLORS.gold}
            emissive={COLORS.gold}
            emissiveIntensity={0.45}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Recessed emissive lights */}
      {[-11, -7, -3, 3, 7, 11].map((x) =>
        [-10, -3, 4, 11].map((z) => (
          <mesh
            key={`${x}-${z}`}
            position={[x, 14.08, z]}
          >
            <cylinderGeometry args={[0.16, 0.16, 0.08, 8]} />

            <meshStandardMaterial
              color={COLORS.champagne}
              emissive={COLORS.champagne}
              emissiveIntensity={0.8}
              toneMapped={false}
            />
          </mesh>
        ))
      )}
    </group>
  )
}

// ==========================================
// STEPPED SEATING PLATFORMS
// ==========================================

function SeatingPlatforms({ rows }) {
  return (
    <group>
      {Array.from({ length: rows }).map((_, index) => {
        const rowHeight = index * ROW_RISE
        const rowZ = -5 + index * ROW_SPACING

        return (
          <group
            key={index}
            position={[0, rowHeight, rowZ]}
          >
            {/* Platform top aligns with seat base */}
            <mesh position={[0, -0.11, 0]}>
              <boxGeometry args={[26, 0.22, 1.85]} />

              <meshStandardMaterial
                color={
                  index % 2 === 0
                    ? '#39343A'
                    : '#302C32'
                }
                roughness={0.6}
              />
            </mesh>

            {/* Gold front edge */}
            <mesh position={[0, 0.015, -0.9]}>
              <boxGeometry args={[26, 0.055, 0.045]} />

              <meshStandardMaterial
                color={COLORS.gold}
                metalness={0.7}
                roughness={0.3}
                emissive={COLORS.gold}
                emissiveIntensity={0.15}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

// ==========================================
// AISLE LIGHTS
// ==========================================

function AisleLights({ rows }) {
  const positions = []

  for (let row = 0; row < rows; row++) {
    const z = -5 + row * ROW_SPACING
    const y = row * ROW_RISE + 0.08

    positions.push([-12.1, y, z])
    positions.push([-1.2, y, z])
    positions.push([1.2, y, z])
    positions.push([12.1, y, z])
  }

  return (
    <group>
      {positions.map(([x, y, z], index) => (
        <mesh
          key={index}
          position={[x, y, z]}
        >
          <cylinderGeometry args={[0.12, 0.12, 0.06, 8]} />

          <meshStandardMaterial
            color={COLORS.champagne}
            emissive={COLORS.champagne}
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// OPTIMISED AUDITORIUM LIGHTING
// ==========================================

function AuditoriumLighting() {
  return (
    <>
      <ambientLight intensity={0.75} />

      <hemisphereLight
        skyColor="#E7D7BD"
        groundColor="#321923"
        intensity={0.45}
      />

      <directionalLight
        position={[0, 13, 8]}
        intensity={0.7}
        castShadow={false}
      />

      {/* Main screen illumination */}
      <pointLight
        position={[0, 6, -9]}
        color="#E9CC91"
        intensity={4}
        distance={20}
        decay={2}
      />

      {/* Soft ambient illumination */}
      <pointLight
        position={[0, 10, 7]}
        color="#754354"
        intensity={2}
        distance={24}
        decay={2}
      />
    </>
  )
}

// ==========================================
// MAIN AUDITORIUM
// ==========================================

export default function CinemaAuditorium({
  movieTitle = 'NOW SHOWING',

  selectedSeats = [],
  occupiedSeats = [],

  onSeatSelect,

  maxSelectable = 4,

  rows = 8,
  seatsPerRow = 12,
}) {
  return (
    <group>
      <AuditoriumLighting />

      <AuditoriumFloor />

      <AcousticWall side={-1} />
      <AcousticWall side={1} />

      <RearWall />

      <AuditoriumCeiling />

      <SeatingPlatforms rows={rows} />

      <AisleLights rows={rows} />

      <CinemaScreen movieTitle={movieTitle} />

      <CinemaSeats
        rows={rows}
        seatsPerRow={seatsPerRow}
        selectedSeats={selectedSeats}
        occupiedSeats={occupiedSeats}
        onSeatSelect={onSeatSelect}
        maxSelectable={maxSelectable}
      />
    </group>
  )
}