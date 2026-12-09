import { useMemo } from 'react'

import {
  RoundedBox,
  Text,
} from '@react-three/drei'

import CinemaScreen from './CinemaScreen'
import CinemaSeats from './CinemaSeats'

// ==========================================
// CINEMA AUDITORIUM COLOUR PALETTE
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
// MAIN FLOOR
// ==========================================

function AuditoriumFloor() {
  return (
    <group>
      <mesh
        position={[0, -0.35, 1]}
        receiveShadow
      >
        <boxGeometry args={[29, 0.7, 36]} />

        <meshStandardMaterial
          color={COLORS.floor}
          roughness={0.3}
          metalness={0.18}
        />
      </mesh>

      {/* Front stage platform */}
      <RoundedBox
        args={[23, 0.65, 3.2]}
        radius={0.16}
        smoothness={6}
        position={[0, 0.05, -12]}
        receiveShadow
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          roughness={0.48}
        />
      </RoundedBox>

      {/* Stage gold trim */}
      <mesh position={[0, 0.39, -10.4]}>
        <boxGeometry args={[22.8, 0.055, 0.07]} />

        <meshStandardMaterial
          color={COLORS.gold}
          metalness={0.8}
          roughness={0.25}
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
      {/* Main acoustic wall */}
      <RoundedBox
        args={[0.65, 14, 34]}
        radius={0.12}
        smoothness={5}
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          roughness={0.85}
        />
      </RoundedBox>

      {/* Decorative acoustic panels */}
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
            smoothness={4}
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

          {/* Vertical gold detailing */}
          <mesh
            position={[-side * 0.075, 0, -0.95]}
          >
            <boxGeometry args={[0.045, 8.2, 0.035]} />

            <meshStandardMaterial
              color={COLORS.gold}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Lower wall trim */}
      <mesh position={[-side * 0.36, -5.9, 0]}>
        <boxGeometry args={[0.12, 0.12, 34]} />

        <meshStandardMaterial
          color={COLORS.gold}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Side ambient lights */}
      {[-12, -5, 2, 9, 14].map((z, index) => (
        <pointLight
          key={index}
          position={[-side * 0.65, -2.8, z]}
          color="#E9CC91"
          intensity={1.1}
          distance={4}
        />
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
        smoothness={5}
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          roughness={0.85}
        />
      </RoundedBox>

      {/* Decorative central panel */}
      <RoundedBox
        args={[12, 7, 0.18]}
        radius={0.12}
        smoothness={6}
        position={[0, 0, -0.46]}
      >
        <meshStandardMaterial
          color={COLORS.burgundy}
          roughness={0.7}
        />
      </RoundedBox>

      <Text
        position={[0, 0, -0.35]}
        fontSize={0.85}
        color={COLORS.champagne}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
      >
        THE CINEMA EXPERIENCE
      </Text>

      {/* Gold architectural lines */}
      {[-10, -7, 7, 10].map((x) => (
        <mesh
          key={x}
          position={[x, 0, -0.42]}
        >
          <boxGeometry args={[0.07, 10, 0.08]} />

          <meshStandardMaterial
            color={COLORS.gold}
            metalness={0.8}
            roughness={0.25}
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
      {/* Ceiling structure */}
      <mesh position={[0, 14.5, 1]}>
        <boxGeometry args={[29, 0.7, 36]} />

        <meshStandardMaterial
          color="#211D22"
          roughness={0.85}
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
            emissiveIntensity={0.3}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Recessed ceiling lights */}
      {[-11, -7, -3, 3, 7, 11].map((x) =>
        [-10, -3, 4, 11].map((z) => (
          <group key={`${x}-${z}`}>
            <mesh position={[x, 14.08, z]}>
              <cylinderGeometry
                args={[0.16, 0.16, 0.08, 24]}
              />

              <meshStandardMaterial
                color={COLORS.champagne}
                emissive={COLORS.champagne}
                emissiveIntensity={0.55}
              />
            </mesh>

            <pointLight
              position={[x, 13.8, z]}
              color="#E9CC91"
              intensity={0.45}
              distance={5}
            />
          </group>
        ))
      )}
    </group>
  )
}

// ==========================================
// SEATING PLATFORM
// ==========================================

function SeatingPlatforms() {
  const platforms = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, index) => ({
        z: -5 + index * 2.05,
        y: index * 0.16,
      })),
    []
  )

  return (
    <group>
      {platforms.map((platform, index) => (
        <group
          key={index}
          position={[0, platform.y, platform.z]}
        >
          {/* Raised row platform */}
          <mesh
            position={[0, -0.04, 0]}
            receiveShadow
          >
            <boxGeometry args={[26, 0.22, 1.85]} />

            <meshStandardMaterial
              color={
                index % 2 === 0
                  ? '#39343A'
                  : '#302C32'
              }
              roughness={0.55}
            />
          </mesh>

          {/* Front gold edge */}
          <mesh position={[0, 0.08, -0.9]}>
            <boxGeometry args={[26, 0.055, 0.045]} />

            <meshStandardMaterial
              color={COLORS.gold}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// ==========================================
// AISLE LIGHTS
// ==========================================

function AisleLights() {
  const positions = []

  for (let row = 0; row < 8; row++) {
    const z = -5 + row * 2.05

    positions.push([-12.1, z])
    positions.push([-1.2, z])
    positions.push([1.2, z])
    positions.push([12.1, z])
  }

  return (
    <group>
      {positions.map(([x, z], index) => (
        <group
          key={index}
          position={[x, 0.1, z]}
        >
          <mesh>
            <cylinderGeometry
              args={[0.12, 0.12, 0.06, 20]}
            />

            <meshStandardMaterial
              color={COLORS.champagne}
              emissive={COLORS.champagne}
              emissiveIntensity={0.8}
            />
          </mesh>

          <pointLight
            position={[0, 0.2, 0]}
            color="#E9CC91"
            intensity={0.3}
            distance={2.5}
          />
        </group>
      ))}
    </group>
  )
}

// ==========================================
// AUDITORIUM LIGHTING
// ==========================================

function AuditoriumLighting() {
  return (
    <>
      <ambientLight intensity={0.55} />

      <hemisphereLight
        skyColor="#E7D7BD"
        groundColor="#321923"
        intensity={0.55}
      />

      <directionalLight
        position={[0, 13, 8]}
        intensity={0.65}
        castShadow
      />

      {/* Warm screen illumination */}
      <pointLight
        position={[0, 6, -9]}
        color="#E9CC91"
        intensity={7}
        distance={22}
      />

      {/* Ambient burgundy lighting */}
      <pointLight
        position={[-10, 8, 5]}
        color="#754354"
        intensity={3}
        distance={18}
      />

      <pointLight
        position={[10, 8, 5]}
        color="#754354"
        intensity={3}
        distance={18}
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

      <SeatingPlatforms />

      <AisleLights />

      {/* Cinema screen */}
      <CinemaScreen movieTitle={movieTitle} />

      {/* Interactive cinema seats */}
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