import { useRef, useState } from 'react'

import { Canvas, useFrame } from '@react-three/fiber'

import CinemaLobby from './CinemaLobby'

import * as THREE from 'three'

import {
  OrbitControls,
  Text,
  RoundedBox,
} from '@react-three/drei'

// ==========================================
// LUXURY CINEMA COLOUR PALETTE
// ==========================================

const COLORS = {
  burgundy: '#542638',
  burgundyDark: '#321923',
  burgundyLight: '#754354',

  beige: '#C9B69A',
  cream: '#E7D7BD',
  stone: '#A99A86',

  gold: '#D9B779',
  champagne: '#E9CC91',

  glass: '#53666A',
  glassLight: '#9BAEAA',

  dark: '#29272A',
  road: '#444247',
}

// ==========================================
// LIGHTING
// ==========================================

function ArchitecturalLights() {
  return (
    <>
      <ambientLight intensity={0.85} />

      <hemisphereLight
        skyColor="#D9C9BB"
        groundColor="#45333A"
        intensity={1.1}
      />

      <directionalLight
        position={[15, 25, 15]}
        intensity={2}
        castShadow
      />

      <pointLight
        position={[0, 7, 11]}
        color="#FFD59A"
        intensity={20}
        distance={28}
      />

      <pointLight
        position={[-12, 7, 5]}
        color="#C77A80"
        intensity={8}
        distance={20}
      />

      <pointLight
        position={[12, 7, 5]}
        color="#E7B77B"
        intensity={8}
        distance={20}
      />

      <pointLight
        position={[0, 10, -5]}
        color="#F4D6A0"
        intensity={9}
        distance={25}
      />

      <pointLight
        position={[0, 3, 18]}
        color="#D9A86C"
        intensity={5}
        distance={25}
      />
    </>
  )
}

// ==========================================
// MAIN BUILDING
// ==========================================

function BuildingStructure() {
  return (
    <group>

      {/* Main architectural body */}

      <RoundedBox
        args={[29, 12, 15]}
        radius={0.65}
        smoothness={8}
        position={[0, 6.2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={COLORS.beige}
          roughness={0.75}
        />
      </RoundedBox>

      {/* Burgundy upper facade */}

      <RoundedBox
        args={[28.7, 5.8, 0.65]}
        radius={0.45}
        smoothness={8}
        position={[0, 8.8, 7.45]}
        castShadow
      >
        <meshStandardMaterial
          color={COLORS.burgundy}
          roughness={0.65}
        />
      </RoundedBox>

      {/* Burgundy side wings */}

      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[0.45, 10.5, 13.5]}
          radius={0.2}
          smoothness={5}
          position={[side * 14.55, 5.9, 0]}
          castShadow
        >
          <meshStandardMaterial
            color={COLORS.burgundyDark}
            roughness={0.7}
          />
        </RoundedBox>
      ))}

      {/* Upper beige architectural band */}

      <RoundedBox
        args={[29.5, 0.65, 15.5]}
        radius={0.3}
        smoothness={6}
        position={[0, 12.1, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={COLORS.cream}
          roughness={0.5}
        />
      </RoundedBox>

      {/* Roof overhang */}

      <RoundedBox
        args={[31, 0.35, 16.5]}
        radius={0.3}
        smoothness={8}
        position={[0, 12.55, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          roughness={0.55}
        />
      </RoundedBox>

      {/* Decorative horizontal bands */}

      {[3.4, 5.2, 11.5].map((y) => (
        <mesh
          key={y}
          position={[0, y, 7.62]}
        >
          <boxGeometry args={[28.5, 0.09, 0.08]} />

          <meshStandardMaterial
            color={COLORS.champagne}
            emissive={COLORS.gold}
            emissiveIntensity={0.65}
          />
        </mesh>
      ))}

    </group>
  )
}

// ==========================================
// CURVED ARCHITECTURAL PILLARS
// ==========================================

function LuxuryPillars() {
  const positions = [
    -13,
    -10,
    -7,
    -4,
    4,
    7,
    10,
    13,
  ]

  return (
    <group>

      {positions.map((x, index) => (
        <group
          key={index}
          position={[x, 5.7, 7.9]}
        >

          {/* Main rounded pillar */}

          <mesh
            castShadow
            position={[0, 0, 0]}
          >
            <cylinderGeometry
              args={[0.23, 0.34, 10.8, 24]}
            />

            <meshStandardMaterial
              color={COLORS.cream}
              metalness={0.35}
              roughness={0.3}
            />
          </mesh>

          {/* Gold pillar base */}

          <mesh position={[0, -5.35, 0]}>
            <cylinderGeometry
              args={[0.42, 0.42, 0.22, 24]}
            />

            <meshStandardMaterial
              color={COLORS.gold}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>

          {/* Gold pillar crown */}

          <mesh position={[0, 5.35, 0]}>
            <cylinderGeometry
              args={[0.37, 0.29, 0.2, 24]}
            />

            <meshStandardMaterial
              color={COLORS.champagne}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>

          {/* Integrated light strip */}

          <mesh position={[0.12, 0, 0.24]}>
            <boxGeometry args={[0.045, 9.8, 0.04]} />

            <meshStandardMaterial
              color="#FFF0CE"
              emissive="#E7B879"
              emissiveIntensity={2.5}
            />
          </mesh>

        </group>
      ))}

    </group>
  )
}

// ==========================================
// CURVED ENTRANCE ARCHITECTURE
// ==========================================

function EntranceArchitecture() {
  return (
    <group>

      {/* Main curved entrance frame */}

      <mesh position={[0, 3.8, 8.05]}>
        <boxGeometry args={[18, 0.22, 0.25]} />

        <meshStandardMaterial
          color={COLORS.gold}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>

      {/* Curved entrance side columns */}

      {[-9, 9].map((x) => (
        <mesh
          key={x}
          position={[x, 3.1, 8.05]}
        >
          <cylinderGeometry
            args={[0.15, 0.2, 6.2, 24]}
          />

          <meshStandardMaterial
            color={COLORS.champagne}
            metalness={0.65}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Main glass lobby */}

      <RoundedBox
        args={[18, 5.9, 0.18]}
        radius={0.18}
        smoothness={8}
        position={[0, 3.2, 7.2]}
      >
        <meshPhysicalMaterial
          color={COLORS.glassLight}
          transparent
          opacity={0.36}
          roughness={0.12}
          metalness={0.15}
          transmission={0.35}
        />
      </RoundedBox>

      {/* Glass panel divisions */}

      {Array.from({ length: 10 }).map((_, i) => {
        const x = -8.1 + i * 1.8

        return (
          <mesh
            key={i}
            position={[x, 3.2, 7.34]}
          >
            <boxGeometry args={[0.055, 5.8, 0.08]} />

            <meshStandardMaterial
              color={COLORS.champagne}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
        )
      })}

      {/* Entrance doors */}

      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[1.6, 4.7, 0.09]}
          radius={0.12}
          smoothness={6}
          position={[side * 0.85, 2.8, 7.48]}
        >
          <meshPhysicalMaterial
            color="#A7C1C5"
            transparent
            opacity={0.4}
            roughness={0.1}
            transmission={0.5}
          />
        </RoundedBox>
      ))}

    </group>
  )
}

// ==========================================
// LUXURY CURVED CANOPY
// ==========================================

function EntranceCanopy() {
  return (
    <group position={[0, 5.4, 10.1]}>

      {/* Main canopy */}

      <RoundedBox
        args={[21, 0.65, 5.8]}
        radius={0.65}
        smoothness={12}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={COLORS.burgundy}
          metalness={0.25}
          roughness={0.4}
        />
      </RoundedBox>

      {/* Champagne canopy edge */}

      <RoundedBox
        args={[21.1, 0.1, 5.9]}
        radius={0.4}
        smoothness={10}
        position={[0, -0.36, 0]}
      >
        <meshStandardMaterial
          color={COLORS.champagne}
          emissive={COLORS.gold}
          emissiveIntensity={1.3}
          metalness={0.65}
        />
      </RoundedBox>

      {/* Warm ceiling lights */}

      {Array.from({ length: 15 }).map((_, i) => (
        <mesh
          key={i}
          position={[-9.2 + i * 1.32, -0.36, 1.6]}
        >
          <cylinderGeometry args={[0.12, 0.12, 0.06, 16]} />

          <meshStandardMaterial
            color="#FFF0CC"
            emissive="#FFD08B"
            emissiveIntensity={3}
          />
        </mesh>
      ))}

      {/* Canopy support columns */}

      {[-9.6, 9.6].map((x) => (
        <mesh
          key={x}
          position={[x, -2.6, 1.8]}
          castShadow
        >
          <cylinderGeometry
            args={[0.22, 0.3, 5, 24]}
          />

          <meshStandardMaterial
            color={COLORS.beige}
            metalness={0.45}
            roughness={0.3}
          />
        </mesh>
      ))}

    </group>
  )
}

// ==========================================
// CENTRAL PVR SIGNAGE
// ==========================================

function CinemaSignage() {
  return (
    <group position={[0, 9.2, 8.05]}>

      <RoundedBox
        args={[9.8, 2.5, 0.45]}
        radius={0.25}
        smoothness={10}
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          metalness={0.35}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Gold border */}

      {[-1.18, 1.18].map((y) => (
        <mesh
          key={y}
          position={[0, y, 0.25]}
        >
          <boxGeometry args={[9.3, 0.035, 0.04]} />

          <meshStandardMaterial
            color={COLORS.champagne}
            emissive={COLORS.gold}
            emissiveIntensity={2}
          />
        </mesh>
      ))}

      <Text
        position={[0, 0.3, 0.27]}
        fontSize={1.2}
        letterSpacing={0.12}
        anchorX="center"
        anchorY="middle"
        color="#F2D8A7"
      >
        PVR
      </Text>

      <Text
        position={[0, -0.55, 0.27]}
        fontSize={0.34}
        letterSpacing={0.25}
        anchorX="center"
        anchorY="middle"
        color="#F8E5C5"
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
          position={[side * 9.5, 9.1, 8.05]}
        >
          {/* Outer display frame */}
          <RoundedBox
            args={[5.2, 3.1, 0.45]}
            radius={0.18}
            smoothness={8}
          >
            <meshStandardMaterial
              color={COLORS.burgundyDark}
              metalness={0.65}
              roughness={0.28}
            />
          </RoundedBox>

          {/* Inner display */}
          <mesh position={[0, 0, 0.24]}>
            <planeGeometry args={[4.85, 2.75]} />

            <meshStandardMaterial
              color={side === -1 ? '#754653' : '#526B70'}
              emissive={side === -1 ? '#42202D' : '#243C42'}
              emissiveIntensity={0.7}
            />
          </mesh>

          {/* Poster artwork area */}
          <mesh position={[0, 0, 0.27]}>
            <planeGeometry args={[4.5, 2.35]} />

            <meshStandardMaterial
              color={side === -1 ? '#C99C72' : '#A5B5A4'}
              emissive={side === -1 ? '#65452C' : '#435746'}
              emissiveIntensity={0.4}
            />
          </mesh>

          {/* Gold frame lighting */}
          {[ -1, 1 ].map((y) => (
            <mesh
              key={y}
              position={[0, y * 1.48, 0.27]}
            >
              <boxGeometry args={[4.95, 0.045, 0.04]} />

              <meshStandardMaterial
                color={COLORS.champagne}
                emissive={COLORS.gold}
                emissiveIntensity={2}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

// ==========================================
// DECORATIVE FACADE DETAILS
// ==========================================

function FacadeDetails() {
  return (
    <group>

      {/* Vertical champagne fins */}

      {Array.from({ length: 13 }).map((_, i) => {
        const x = -12 + i * 2

        return (
          <group
            key={i}
            position={[x, 8.2, 7.82]}
          >

            <mesh>
              <boxGeometry args={[0.075, 5.3, 0.1]} />

              <meshStandardMaterial
                color={COLORS.champagne}
                emissive={COLORS.gold}
                emissiveIntensity={1.1}
              />
            </mesh>

          </group>
        )
      })}

      {/* Decorative burgundy side panels */}

      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[1.5, 8.5, 0.18]}
          radius={0.25}
          smoothness={8}
          position={[side * 13.1, 6.2, 7.65]}
        >
          <meshStandardMaterial
            color={COLORS.burgundyLight}
            roughness={0.55}
          />
        </RoundedBox>
      ))}

    </group>
  )
}

// ==========================================
// PARKING CARS
// ==========================================

function Car({ position, color, rotation = 0 }) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
    >
      {/* Main body */}
      <RoundedBox
        args={[2.2, 0.78, 4.6]}
        radius={0.28}
        smoothness={8}
        position={[0, 0.85, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={color}
          metalness={0.65}
          roughness={0.23}
        />
      </RoundedBox>

      {/* Front bonnet */}
      <RoundedBox
        args={[2.05, 0.18, 1.35]}
        radius={0.12}
        smoothness={6}
        position={[0, 1.22, 1.45]}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.65}
          roughness={0.23}
        />
      </RoundedBox>

      {/* Rear section */}
      <RoundedBox
        args={[2.05, 0.2, 1.1]}
        radius={0.12}
        smoothness={6}
        position={[0, 1.2, -1.55]}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.65}
          roughness={0.23}
        />
      </RoundedBox>

      {/* Cabin */}
      <RoundedBox
        args={[1.8, 0.95, 2.45]}
        radius={0.3}
        smoothness={10}
        position={[0, 1.62, -0.12]}
      >
        <meshPhysicalMaterial
          color="#27383F"
          metalness={0.35}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.12}
        />
      </RoundedBox>

      {/* Roof */}
      <RoundedBox
        args={[1.72, 0.13, 2.1]}
        radius={0.18}
        smoothness={8}
        position={[0, 2.13, -0.15]}
      >
        <meshStandardMaterial
          color="#29272B"
          metalness={0.7}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Front windshield */}
      <mesh position={[0, 1.83, 1.12]}>
        <planeGeometry args={[1.55, 0.63]} />

        <meshPhysicalMaterial
          color="#71868A"
          metalness={0.25}
          roughness={0.12}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Rear windshield */}
      <mesh
        position={[0, 1.83, -1.36]}
        rotation={[0, Math.PI, 0]}
      >
        <planeGeometry args={[1.5, 0.62]} />

        <meshPhysicalMaterial
          color="#52666C"
          metalness={0.3}
          roughness={0.15}
        />
      </mesh>

      {/* Side windows */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[-0.72, 0.55].map((z) => (
            <mesh
              key={z}
              position={[side * 0.91, 1.72, z]}
              rotation={[0, side * Math.PI / 2, 0]}
            >
              <planeGeometry args={[0.95, 0.58]} />

              <meshPhysicalMaterial
                color="#627A80"
                metalness={0.3}
                roughness={0.14}
                transparent
                opacity={0.8}
              />
            </mesh>
          ))}

          {/* Side mirrors */}
          <RoundedBox
            args={[0.3, 0.18, 0.35]}
            radius={0.07}
            smoothness={5}
            position={[side * 1.15, 1.55, 0.85]}
          >
            <meshStandardMaterial
              color={color}
              metalness={0.6}
              roughness={0.25}
            />
          </RoundedBox>
        </group>
      ))}

      {/* Wheels and alloy rims */}
      {[-1, 1].map((side) =>
        [-1.4, 1.4].map((z) => (
          <group
            key={`${side}-${z}`}
            position={[side * 1.08, 0.58, z]}
          >
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.4, 0.4, 0.2, 24]} />

              <meshStandardMaterial
                color="#151518"
                roughness={0.9}
              />
            </mesh>

            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.25, 0.25, 0.22, 24]} />

              <meshStandardMaterial
                color="#BFC1C0"
                metalness={0.95}
                roughness={0.18}
              />
            </mesh>

            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.09, 0.09, 0.23, 16]} />

              <meshStandardMaterial
                color="#55565A"
                metalness={0.8}
              />
            </mesh>
          </group>
        ))
      )}

      {/* Front grille */}
      <RoundedBox
        args={[0.95, 0.32, 0.06]}
        radius={0.08}
        smoothness={5}
        position={[0, 0.83, 2.32]}
      >
        <meshStandardMaterial
          color="#25262A"
          metalness={0.8}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Front headlights */}
      {[-0.75, 0.75].map((x) => (
        <mesh
          key={x}
          position={[x, 1.02, 2.32]}
        >
          <boxGeometry args={[0.48, 0.17, 0.06]} />

          <meshStandardMaterial
            color="#FFF1D0"
            emissive="#FFE0A0"
            emissiveIntensity={2.5}
          />
        </mesh>
      ))}

      {/* Rear lights */}
      {[-0.75, 0.75].map((x) => (
        <mesh
          key={x}
          position={[x, 1.02, -2.32]}
        >
          <boxGeometry args={[0.42, 0.2, 0.06]} />

          <meshStandardMaterial
            color="#A51F39"
            emissive="#B52643"
            emissiveIntensity={2}
          />
        </mesh>
      ))}

      {/* Front and rear bumpers */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[0, 0.52, side * 2.3]}
        >
          <boxGeometry args={[1.85, 0.16, 0.16]} />

          <meshStandardMaterial
            color="#38383B"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}
// ==========================================
// PARKING COMPOUND
// ==========================================

function ParkingArea() {
  const cars = [
    {
      position: [-12, 0, 23],
      color: '#8C3048',
      rotation: 0,
    },
    {
      position: [-6, 0, 27],
      color: '#C8B89F',
      rotation: 0,
    },
    {
      position: [6, 0, 27],
      color: '#45484E',
      rotation: 0,
    },
    {
      position: [12, 0, 23],
      color: '#A68A62',
      rotation: 0,
    },
  ]

  return (
    <group>

      {/* Parking surface */}

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 24]}
        receiveShadow
      >
        <planeGeometry args={[42, 27]} />

        <meshStandardMaterial
          color="#555158"
          roughness={0.3}
          metalness={0.18}
        />
      </mesh>

      {/* Parking bay markings */}

      {Array.from({ length: 9 }).map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[-16 + i * 4, 0.015, 24]}
        >
          <planeGeometry args={[0.055, 11]} />

          <meshStandardMaterial
            color="#E6DCCB"
            emissive="#8A7969"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}

      {/* Cars */}

      {cars.map((car, i) => (
        <Car
          key={i}
          {...car}
        />
      ))}

      {/* Parking lights */}

      {[-18, -9, 9, 18].map((x) => (
        <group
          key={x}
          position={[x, 0, 17]}
        >

          <mesh position={[0, 3, 0]}>
            <cylinderGeometry args={[0.1, 0.15, 6, 12]} />

            <meshStandardMaterial
              color={COLORS.burgundyDark}
              metalness={0.6}
            />
          </mesh>

          <mesh position={[0, 6.1, 0]}>
            <boxGeometry args={[0.7, 0.12, 0.35]} />

            <meshStandardMaterial
              color="#FFF0D0"
              emissive="#FFD59A"
              emissiveIntensity={3}
            />
          </mesh>

          <pointLight
            position={[0, 5.8, 0]}
            color="#FFD29A"
            intensity={4}
            distance={12}
          />

        </group>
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

      {/* Main ground */}

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, 8]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />

        <meshStandardMaterial
          color={COLORS.road}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* Forecourt tiles */}

      {Array.from({ length: 20 }).map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[-24 + i * 2.5, -0.075, 14]}
        >
          <planeGeometry args={[0.035, 28]} />

          <meshStandardMaterial
            color="#B7A48D"
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Metallic bollards */}

      {Array.from({ length: 12 }).map((_, i) => {
        const x = -11 + i * 2

        return (
          <group
            key={i}
            position={[x, 0, 15]}
          >

            <mesh position={[0, 0.55, 0]}>
              <cylinderGeometry args={[0.14, 0.18, 1.1, 20]} />

              <meshStandardMaterial
                color="#C9B69A"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>

            <mesh position={[0, 1.12, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 0.08, 20]} />

              <meshStandardMaterial
                color={COLORS.champagne}
                emissive={COLORS.gold}
                emissiveIntensity={2}
              />
            </mesh>

          </group>
        )
      })}

    </group>
  )
}

// ==========================================
// LANDSCAPING
// ==========================================

function Landscaping() {
  return (
    <group>

      {[-19, 19].map((x) => (
        <group
          key={x}
          position={[x, 0, 7]}
        >

          {/* Planter */}

          <RoundedBox
            args={[3, 0.65, 5]}
            radius={0.25}
            smoothness={6}
            position={[0, 0.25, 0]}
          >
            <meshStandardMaterial
              color={COLORS.burgundyDark}
              roughness={0.75}
            />
          </RoundedBox>

          {/* Decorative shrubs */}

          {[-1.4, 0, 1.4].map((z) => (
            <mesh
              key={z}
              position={[0, 1.05, z]}
              castShadow
            >
              <sphereGeometry args={[0.75, 12, 12]} />

              <meshStandardMaterial
                color="#53634C"
                roughness={0.9}
              />
            </mesh>
          ))}

        </group>
      ))}

    </group>
  )
}

// ==========================================
// COMPLETE CINEMA MODEL
// ==========================================
function GrandEntranceGate() {
  return (
    <group position={[0, 0, 37]}>

      {/* Left and right entrance pillars */}
      {[-19, 19].map((x) => (
        <group key={x} position={[x, 0, 0]}>

          <RoundedBox
            args={[2.2, 7.5, 1.8]}
            radius={0.3}
            smoothness={8}
            position={[0, 3.75, 0]}
            castShadow
          >
            <meshStandardMaterial
              color={COLORS.burgundy}
              metalness={0.3}
              roughness={0.4}
            />
          </RoundedBox>

          {/* Gold cap */}
          <RoundedBox
            args={[2.4, 0.25, 2]}
            radius={0.12}
            smoothness={6}
            position={[0, 7.55, 0]}
          >
            <meshStandardMaterial
              color={COLORS.champagne}
              metalness={0.7}
              roughness={0.25}
            />
          </RoundedBox>

          {/* Pillar light */}
          <mesh position={[0, 4, 0.94]}>
            <boxGeometry args={[0.09, 5.3, 0.05]} />

            <meshStandardMaterial
              color="#FFF0D0"
              emissive="#E6B879"
              emissiveIntensity={2.5}
            />
          </mesh>

        </group>
      ))}

      {/* Entrance signage */}
      <RoundedBox
        args={[12, 1.6, 0.7]}
        radius={0.22}
        smoothness={8}
        position={[0, 7, 0]}
      >
        <meshStandardMaterial
          color={COLORS.burgundyDark}
          metalness={0.5}
          roughness={0.3}
        />
      </RoundedBox>

      <Text
        position={[0, 7, 0.4]}
        fontSize={0.72}
        letterSpacing={0.18}
        anchorX="center"
        anchorY="middle"
        color="#F1D6A5"
      >
        PVR CINEMAS
      </Text>

      {/* Side fencing */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh
            position={[side * 11.5, 1.2, 0]}
          >
            <boxGeometry args={[13, 0.12, 0.16]} />

            <meshStandardMaterial
              color={COLORS.champagne}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {Array.from({ length: 9 }).map((_, i) => (
            <mesh
              key={i}
              position={[
                side * (5.5 + i * 1.5),
                0.6,
                0,
              ]}
            >
              <cylinderGeometry args={[0.055, 0.055, 1.2, 12]} />

              <meshStandardMaterial
                color={COLORS.gold}
                metalness={0.8}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Gate lighting */}
      {[-19, 19].map((x) => (
        <pointLight
          key={x}
          position={[x, 5, 2]}
          color="#FFD59A"
          intensity={7}
          distance={15}
        />
      ))}

    </group>
  )
}

function EmergencyExits() {
  return (
    <group>
      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * 14.7, 0, -1]}
          rotation={[0, side * Math.PI / 2, 0]}
        >

          {/* Door frame */}
          <RoundedBox
            args={[2.5, 3.8, 0.22]}
            radius={0.12}
            smoothness={6}
            position={[0, 2, 0]}
          >
            <meshStandardMaterial
              color={COLORS.gold}
              metalness={0.65}
              roughness={0.3}
            />
          </RoundedBox>

          {/* Door */}
          <mesh position={[0, 2, 0.14]}>
            <boxGeometry args={[2.2, 3.5, 0.1]} />

            <meshStandardMaterial
              color="#35413C"
              roughness={0.45}
            />
          </mesh>

          {/* Push bar */}
          <mesh position={[0, 1.9, 0.22]}>
            <boxGeometry args={[1.45, 0.08, 0.08]} />

            <meshStandardMaterial
              color={COLORS.champagne}
              metalness={0.8}
            />
          </mesh>

          {/* EXIT sign */}
          <RoundedBox
            args={[1.8, 0.55, 0.15]}
            radius={0.08}
            smoothness={5}
            position={[0, 4.35, 0.1]}
          >
            <meshStandardMaterial
              color="#174C36"
              emissive="#126B3D"
              emissiveIntensity={1.5}
            />
          </RoundedBox>

          <Text
            position={[0, 4.35, 0.2]}
            fontSize={0.27}
            anchorX="center"
            anchorY="middle"
            color="#D9F9D9"
          >
            EXIT
          </Text>

          {/* Exterior emergency light */}
          <pointLight
            position={[0, 4.5, 0.8]}
            color="#7DDAA0"
            intensity={2}
            distance={6}
          />

        </group>
      ))}
    </group>
  )
}

function CinemaModel() {
  return (
    <>
      <color
        attach="background"
        args={['#25232A']}
      />

      <fog
        attach="fog"
        args={['#25232A', 65, 125]}
      />

      <ArchitecturalLights />

      <BuildingStructure />

      <FacadeDetails />

      <LuxuryPillars />

      <EntranceArchitecture />

      <EntranceCanopy />

      <CinemaSignage />

      <MovieDisplays />

      <Forecourt />

      <ParkingArea />

      <Landscaping />

      <EmergencyExits />

      <GrandEntranceGate />

    </>
  )
}

// ==========================================
// CINEMA BOOKING FLOW
// ==========================================

import CinemaAuditorium from './CinemaAuditorium'
import CinemaControls from './CinemaControls'
import { CINEMA_MOVIES } from './CinemaLobby'

// ==========================================
// CINEMATIC CAMERA TRANSITION
// ==========================================

// Seat coordinates match createSeatRecords() in CinemaSeats.jsx.
// Keeping this formula in sync means the camera arrives at the exact selected row.
function getSeatPreviewDestination(seatId) {
  if (!seatId || typeof seatId !== 'string') return null

  const rowIndex = seatId.charCodeAt(0) - 65
  const seatIndex = Number.parseInt(seatId.slice(1), 10) - 1

  if (
    rowIndex < 0 || rowIndex > 7 ||
    !Number.isInteger(seatIndex) || seatIndex < 0 || seatIndex > 11
  ) {
    return null
  }

  const seatsPerRow = 12
  const rowSpacing = 2.05
  const rowRise = 0.42
  const seatSpacing = 1.35
  const aisleWidth = 1.6
  const leftHalf = Math.floor(seatsPerRow / 2)

  const adjustedIndex = seatIndex < leftHalf
    ? seatIndex
    : seatIndex + aisleWidth / seatSpacing

  const x = (adjustedIndex - (seatsPerRow - 1) / 2) * seatSpacing
  const rowY = rowIndex * rowRise
  const rowZ = -5 + rowIndex * rowSpacing

  // Place the camera at seated eye level, over the selected seat cushion.
  // The previous 1.9-unit height and 3.2-unit orbit radius made the camera
  // float above and travel around the seat instead of feeling seated.
  const eye = new THREE.Vector3(x, rowY + 1.35, rowZ + 0.18)

  // Keep the orbit pivot extremely close to the eye position. This allows
  // the user to look around from the seat without circling several metres
  // away from it.
  const screenDirection = new THREE.Vector3(0, 7.2, -13)
    .sub(eye)
    .normalize()
  const target = eye.clone().addScaledVector(screenDirection, 0.25)

  return { position: eye, target }
}

function CinemaCameraTransition({ view, controlsRef, seatPreviewId }) {
  const initialized = useRef(false)
  const previousView = useRef('exterior')
  const previousSeatPreviewId = useRef(null)
  const returnFromPreview = useRef({
    position: new THREE.Vector3(0, 5.2, 9),
    target: new THREE.Vector3(0, 5, 1),
  })

  const transition = useRef({
    active: false,
    startTime: 0,
    duration: 2.4,
    fromPosition: new THREE.Vector3(),
    fromTarget: new THREE.Vector3(),
    destinationPosition: new THREE.Vector3(),
    destinationTarget: new THREE.Vector3(),
  })

  const destinations = useRef({
    exterior: {
      position: new THREE.Vector3(0, 16, 49),
      target: new THREE.Vector3(0, 5, 5),
    },
    lobby: {
      position: new THREE.Vector3(0, 4, 4),
      target: new THREE.Vector3(0, 2, -5),
    },
    auditorium: {
      position: new THREE.Vector3(0, 5.2, 9),
      target: new THREE.Vector3(0, 5, 1),
    },
  })

  useFrame(({ camera, clock }) => {
    const controls = controlsRef.current
    if (!controls) return

    if (!initialized.current) {
      const initial = destinations.current.exterior
      camera.position.copy(initial.position)
      controls.target.copy(initial.target)
      controls.update()
      initialized.current = true
      previousView.current = view
      previousSeatPreviewId.current = seatPreviewId || null
      return
    }

    const viewChanged = previousView.current !== view
    const previewChanged = previousSeatPreviewId.current !== (seatPreviewId || null)

    if (viewChanged || previewChanged) {
      const wasPreviewing = Boolean(previousSeatPreviewId.current)
      const willPreview = Boolean(seatPreviewId)

      previousView.current = view
      previousSeatPreviewId.current = seatPreviewId || null

      const currentTransition = transition.current
      currentTransition.fromPosition.copy(camera.position)
      currentTransition.fromTarget.copy(controls.target)
      currentTransition.startTime = clock.elapsedTime
      currentTransition.active = true
      controls.enabled = false

      if (willPreview && !wasPreviewing) {
        // Remember the exact camera composition the user had before preview.
        returnFromPreview.current.position.copy(camera.position)
        returnFromPreview.current.target.copy(controls.target)
      }

      let destination = null

      if (willPreview) {
        destination = getSeatPreviewDestination(seatPreviewId)
      } else if (wasPreviewing && view === 'auditorium') {
        destination = returnFromPreview.current
      } else {
        destination = destinations.current[view]
      }

      if (destination) {
        currentTransition.destinationPosition.copy(destination.position)
        currentTransition.destinationTarget.copy(destination.target)
      } else {
        currentTransition.active = false
        controls.enabled = true
      }
    }

    const currentTransition = transition.current
    if (!currentTransition.active) return

    const elapsed = clock.elapsedTime - currentTransition.startTime
    const progress = THREE.MathUtils.clamp(
      elapsed / currentTransition.duration,
      0,
      1
    )
    const eased =
      progress * progress * progress *
      (progress * (progress * 6 - 15) + 10)

    camera.position.lerpVectors(
      currentTransition.fromPosition,
      currentTransition.destinationPosition,
      eased
    )
    controls.target.lerpVectors(
      currentTransition.fromTarget,
      currentTransition.destinationTarget,
      eased
    )
    controls.update()

    if (progress >= 1) {
      camera.position.copy(currentTransition.destinationPosition)
      controls.target.copy(currentTransition.destinationTarget)
      controls.update()
      currentTransition.active = false

      if (seatPreviewId) {
        // Near-zero orbit radius keeps the camera seated in one position.
        // A small zoom range is retained without allowing it to drift away.
        controls.minDistance = 0.15
        controls.maxDistance = 0.45
        controls.minPolarAngle = 0.18
        controls.maxPolarAngle = 2.85
      } else if (view === 'auditorium') {
        controls.minDistance = 2.5
        controls.maxDistance = 10.5
        controls.minPolarAngle = 0.25
        controls.maxPolarAngle = 2.35
      } else {
        controls.minDistance = 3
        controls.maxDistance = 65
        controls.minPolarAngle = 0.08
        controls.maxPolarAngle = Math.PI * 0.75
      }

      controls.enabled = true
    }
  })

  return null
}

// ==========================================
// LOBBY LIGHTING
// ==========================================

function LobbyEnvironment() {
  return (
    <>
      <color attach="background" args={['#29272A']} />

      <fog attach="fog" args={['#29272A', 35, 85]} />

      <ambientLight intensity={0.9} />

      <hemisphereLight
        skyColor="#E7D7BD"
        groundColor="#321923"
        intensity={1.2}
      />

      <directionalLight
        position={[8, 15, 10]}
        intensity={1.5}
        castShadow
      />

      <pointLight
        position={[0, 7, 0]}
        color="#E9CC91"
        intensity={25}
        distance={30}
      />

      <pointLight
        position={[-8, 4, -5]}
        color="#C77A80"
        intensity={8}
        distance={18}
      />

      <pointLight
        position={[8, 4, -5]}
        color="#E7B77B"
        intensity={8}
        distance={18}
      />
    </>
  )
}

// ==========================================
// AUDITORIUM ENVIRONMENT
// ==========================================

function AuditoriumEnvironment() {
  return (
    <>
      <color attach="background" args={['#171419']} />

      <fog attach="fog" args={['#171419', 35, 85]} />
    </>
  )
}

// ==========================================
// SEAT PRICING
// ==========================================

const SEAT_PRICES = {
  silver: 180,
  gold: 280,
  recliner: 400,
}

function getSeatCategory(seatId) {
  const rowLetter = seatId.charAt(0)
  const rowIndex = rowLetter.charCodeAt(0) - 65

  if (rowIndex < 3) return 'silver'
  if (rowIndex < 6) return 'gold'

  return 'recliner'
}

function calculateSeatTotal(seats) {
  return seats.reduce((total, seatId) => {
    const category = getSeatCategory(seatId)

    return total + SEAT_PRICES[category]
  }, 0)
}

function getSeatBreakdown(seats) {
  const breakdown = {
    silver: 0,
    gold: 0,
    recliner: 0,
  }

  seats.forEach((seatId) => {
    breakdown[getSeatCategory(seatId)] += 1
  })

  return breakdown
}

// ==========================================
// BOOKING SUMMARY
// ==========================================

function BookingSummary({
  movie,
  seats,
  onBack,
  onConfirm,
}) {
  const breakdown = getSeatBreakdown(seats)
  const total = calculateSeatTotal(seats)

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'rgba(12,10,13,0.62)',
        backdropFilter: 'blur(9px)',
        zIndex: 20,
        padding: 20,
      }}
    >
      <div
        style={{
          width: 'min(440px, 94vw)',
          padding: 30,
          borderRadius: 18,
          border: '1px solid rgba(233,204,145,0.4)',
          background: 'rgba(40,25,32,0.96)',
          color: '#F1E5D2',
          boxShadow: '0 20px 70px rgba(0,0,0,0.45)',
        }}
      >
        <div
          style={{
            color: '#E9CC91',
            letterSpacing: 3,
            fontSize: 11,
            marginBottom: 12,
          }}
        >
          BOOKING SUMMARY
        </div>

        <h2
          style={{
            fontFamily: 'Georgia, serif',
            fontWeight: 400,
            fontSize: 27,
            margin: '0 0 8px',
          }}
        >
          {movie?.title}
        </h2>

        <p
          style={{
            color: '#BEB0A1',
            fontSize: 13,
            marginBottom: 24,
          }}
        >
          {movie?.language} · {movie?.duration}
        </p>

        <div
          style={{
            borderTop: '1px solid rgba(233,204,145,0.2)',
            borderBottom: '1px solid rgba(233,204,145,0.2)',
            padding: '18px 0',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 15,
            }}
          >
            <span>Selected seats</span>
            <strong>{seats.join(', ')}</strong>
          </div>

          {breakdown.silver > 0 && (
            <PriceRow
              label={`Silver × ${breakdown.silver}`}
              amount={breakdown.silver * SEAT_PRICES.silver}
            />
          )}

          {breakdown.gold > 0 && (
            <PriceRow
              label={`Gold × ${breakdown.gold}`}
              amount={breakdown.gold * SEAT_PRICES.gold}
            />
          )}

          {breakdown.recliner > 0 && (
            <PriceRow
              label={`Recliner × ${breakdown.recliner}`}
              amount={breakdown.recliner * SEAT_PRICES.recliner}
            />
          )}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 25,
          }}
        >
          <span style={{ fontSize: 15 }}>
            Total amount
          </span>

          <strong
            style={{
              fontSize: 26,
              color: '#E9CC91',
            }}
          >
            ₹{total.toLocaleString('en-IN')}
          </strong>
        </div>

        <button
          onClick={onConfirm}
          style={summaryButtonStyle}
        >
          CONFIRM BOOKING
        </button>

        <button
          onClick={onBack}
          style={{
            ...summaryButtonStyle,
            background: 'transparent',
            border: '1px solid rgba(233,204,145,0.35)',
            color: '#E9CC91',
            marginTop: 10,
          }}
        >
          ← BACK TO SEATS
        </button>
      </div>
    </div>
  )
}

function PriceRow({ label, amount }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        color: '#C9B69A',
        fontSize: 13,
        marginTop: 10,
      }}
    >
      <span>{label}</span>
      <span>₹{amount.toLocaleString('en-IN')}</span>
    </div>
  )
}

const summaryButtonStyle = {
  width: '100%',
  padding: '14px 18px',
  border: '1px solid rgba(233,204,145,0.65)',
  borderRadius: 8,
  background: 'linear-gradient(135deg,#8A5B45,#542638)',
  color: '#F8E5C5',
  fontWeight: 600,
  letterSpacing: 1.5,
  cursor: 'pointer',
}

// ==========================================
// MAIN CINEMA SCENE
// ==========================================

function CinemaScene() {
  const controlsRef = useRef()

  const [view, setView] = useState('exterior')

  const [bookingStep, setBookingStep] = useState('movie')

  const [selectedMovie, setSelectedMovie] = useState(null)

  const [ticketQuantity, setTicketQuantity] = useState(2)

  const [selectedSeats, setSelectedSeats] = useState([])

  const [seatPreviewId, setSeatPreviewId] = useState(null)

  const [bookingConfirmed, setBookingConfirmed] = useState(false)

  // ----------------------------------------
  // MOVIE SELECTION
  // ----------------------------------------

  const handleMovieSelect = (movie) => {
    setSelectedMovie(movie)

    setTicketQuantity(2)
    setSelectedSeats([])
    setSeatPreviewId(null)

    setBookingStep('quantity')
  }

  // ----------------------------------------
  // TICKET QUANTITY
  // ----------------------------------------

  const handleQuantityContinue = () => {
    setSelectedSeats([])
    setSeatPreviewId(null)

    setBookingStep('seats')
    setView('auditorium')
  }

  // ----------------------------------------
  // SEAT SELECTION
  // ----------------------------------------

  const handleSeatSelect = (seatId) => {
    setSelectedSeats((current) => {
      if (current.includes(seatId)) {
        return current.filter((seat) => seat !== seatId)
      }

      if (current.length >= ticketQuantity) {
        return current
      }

      return [...current, seatId]
    })
  }

  // ----------------------------------------
  // BACK NAVIGATION
  // ----------------------------------------

  const handleBackToLobby = () => {
    setSeatPreviewId(null)
    setView('lobby')
    setBookingStep('quantity')
  }

  const handleBackToSeats = () => {
    setSeatPreviewId(null)
    setBookingStep('seats')
  }

  const handleExploreSeat = (seatId) => {
    if (!selectedSeats.includes(seatId)) return
    setSeatPreviewId(seatId)
  }

  const handleReturnFromSeatPreview = () => {
    setSeatPreviewId(null)
  }

  // ----------------------------------------
  // FINAL BOOKING
  // ----------------------------------------

  const handleBookingConfirm = () => {
    setBookingConfirmed(true)
  }

  // CinemaControls accepts a single price.
  // We pass the average selected-seat price so
  // its displayed total matches the category total.

  const selectedTotal = calculateSeatTotal(selectedSeats)

  const averageSeatPrice =
    selectedSeats.length > 0
      ? selectedTotal / selectedSeats.length
      : SEAT_PRICES.silver

  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        position: 'relative',
        overflow: 'hidden',
        background: '#171419',
      }}
    >
      <Canvas
        shadows
        camera={{
          position: [0, 16, 49],
          fov: 42,
          near: 0.1,
          far: 200,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          alpha: false,
        }}
      >
        {/* EXTERIOR */}

        {view === 'exterior' && <CinemaModel />}

        {/* LOBBY */}

        {view === 'lobby' && (
          <>
            <LobbyEnvironment />

            <group scale={[0.65, 0.75, 0.55]}>
              <CinemaLobby
                onMovieSelect={handleMovieSelect}
              />
            </group>
          </>
        )}

        {/* AUDITORIUM */}

        {view === 'auditorium' && (
          <>
            <AuditoriumEnvironment />

            <CinemaAuditorium
              movieTitle={selectedMovie?.title || 'NOW SHOWING'}
              selectedSeats={selectedSeats}
              occupiedSeats={[]}
              onSeatSelect={handleSeatSelect}
              maxSelectable={ticketQuantity}
              rows={8}
              seatsPerRow={12}
            />
          </>
        )}

        {/* CAMERA */}

        <CinemaCameraTransition
          view={view}
          controlsRef={controlsRef}
          seatPreviewId={seatPreviewId}
        />

        {/* ORBIT CONTROLS */}

        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableRotate
          enablePan={false}
          enableZoom
          enableDamping
          dampingFactor={0.06}
          minDistance={3}
          maxDistance={65}
          minPolarAngle={0.08}
          maxPolarAngle={Math.PI * 0.75}
          minAzimuthAngle={-Infinity}
          maxAzimuthAngle={Infinity}
        />
      </Canvas>

      {/* ================================== */}
      {/* NAVIGATION */}
      {/* ================================== */}

      {!bookingConfirmed && (
        <>
          {view === 'exterior' && (
            <button
              onClick={() => setView('lobby')}
              style={{
                ...navigationButtonStyle,
                top: 'auto',
                left: '50%',
                bottom: '32px',
                transform: 'translateX(-50%)',
                whiteSpace: 'nowrap',
              }}
            >
              ENTER CINEMA →
            </button>
          )}

          {view === 'lobby' && (
            <button
              onClick={() => {
                setView('exterior')
                setBookingStep('movie')
                setSelectedMovie(null)
              }}
              style={navigationButtonStyle}
            >
              ← BACK TO EXTERIOR
            </button>
          )}

          {view === 'auditorium' && !seatPreviewId && (
            <button
              onClick={handleBackToLobby}
              style={navigationButtonStyle}
            >
              ← BACK TO MOVIES
            </button>
          )}
        </>
      )}

      {/* ================================== */}
      {/* QUANTITY PANEL */}
      {/* ================================== */}

      {view === 'lobby' && selectedMovie && (
        <CinemaControls
          mode="quantity"
          movie={selectedMovie}
          quantity={ticketQuantity}
          onQuantityChange={setTicketQuantity}
          maxTickets={8}
          pricePerSeat={SEAT_PRICES.silver}
          visible={bookingStep === 'quantity'}
          onContinue={handleQuantityContinue}
          onBack={() => {
            setSelectedMovie(null)
            setBookingStep('movie')
          }}
        />
      )}

      {/* ================================== */}
      {/* SEAT SELECTION PANEL */}
      {/* ================================== */}

      {view === 'auditorium' && bookingStep === 'seats' && !seatPreviewId && (
        <CinemaControls
          mode="seats"
          movie={selectedMovie}
          quantity={ticketQuantity}
          ticketCount={ticketQuantity}
          selectedSeats={selectedSeats}
          pricePerSeat={averageSeatPrice}
          maxTickets={ticketQuantity}
          visible
          onContinue={() => setBookingStep('summary')}
          onBack={handleBackToLobby}
          onExploreSeat={handleExploreSeat}
        />
      )}

      {/* ================================== */}
      {/* SELECTED-SEAT 360° PREVIEW */}
      {/* ================================== */}

      {view === 'auditorium' && seatPreviewId && (
        <div
          style={{
            position: 'absolute',
            top: '22px',
            right: '22px',
            zIndex: 25,
            width: 'min(310px, calc(100vw - 36px))',
            padding: '15px 16px',
            borderRadius: '12px',
            border: '1px solid rgba(233,204,145,0.38)',
            background: 'linear-gradient(145deg,rgba(50,25,35,0.92),rgba(25,21,25,0.9))',
            color: '#E7D7BD',
            backdropFilter: 'blur(18px)',
            boxShadow: '0 12px 38px rgba(0,0,0,0.32)',
          }}
        >
          <div
            style={{
              color: '#D9B779',
              fontSize: '9px',
              fontWeight: 800,
              letterSpacing: '2px',
            }}
          >
            360° SEAT PREVIEW
          </div>

          <div
            style={{
              marginTop: '5px',
              color: '#F1D5A0',
              fontSize: '17px',
              fontWeight: 700,
            }}
          >
            Viewing from {seatPreviewId}
          </div>

          <div
            style={{
              marginTop: '5px',
              color: '#BEB0A1',
              fontSize: '11px',
              lineHeight: 1.5,
            }}
          >
            Drag to look around · Scroll to zoom
          </div>

          <button
            type="button"
            onClick={handleReturnFromSeatPreview}
            style={{
              width: '100%',
              marginTop: '12px',
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid rgba(233,204,145,0.65)',
              background: 'linear-gradient(135deg,#754354,#542638)',
              color: '#E9CC91',
              fontSize: '10px',
              fontWeight: 800,
              letterSpacing: '1px',
              cursor: 'pointer',
            }}
          >
            ← RETURN TO SEAT SELECTION
          </button>
        </div>
      )}

      {/* ================================== */}
      {/* BOOKING SUMMARY */}
      {/* ================================== */}

      {bookingStep === 'summary' && !bookingConfirmed && (
        <BookingSummary
          movie={selectedMovie}
          seats={selectedSeats}
          onBack={handleBackToSeats}
          onConfirm={handleBookingConfirm}
        />
      )}

      {/* ================================== */}
      {/* CONFIRMATION */}
      {/* ================================== */}

      {bookingConfirmed && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'rgba(15,12,16,0.85)',
            backdropFilter: 'blur(12px)',
            zIndex: 30,
            padding: 20,
          }}
        >
          <div
            style={{
              maxWidth: 420,
              width: '100%',
              textAlign: 'center',
              padding: 35,
              borderRadius: 18,
              background: '#321923',
              border: '1px solid rgba(233,204,145,0.5)',
              color: '#F1E5D2',
            }}
          >
            <div
              style={{
                color: '#E9CC91',
                fontSize: 12,
                letterSpacing: 3,
                marginBottom: 18,
              }}
            >
              BOOKING CONFIRMED
            </div>

            <h2
              style={{
                fontFamily: 'Georgia,serif',
                fontSize: 30,
                fontWeight: 400,
              }}
            >
              Enjoy the show!
            </h2>

            <p style={{ color: '#C9B69A' }}>
              {selectedMovie?.title}
            </p>

            <p style={{ marginTop: 18 }}>
              Seats: {selectedSeats.join(', ')}
            </p>

            <h2 style={{ color: '#E9CC91' }}>
              ₹{selectedTotal.toLocaleString('en-IN')}
            </h2>

            <button
              onClick={() => {
                setBookingConfirmed(false)
                setSelectedMovie(null)
                setSelectedSeats([])
                setSeatPreviewId(null)
                setTicketQuantity(2)
                setBookingStep('movie')
                setView('exterior')
              }}
              style={summaryButtonStyle}
            >
              RETURN TO CINEMA
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const navigationButtonStyle = {
  position: 'absolute',
  top: '24px',
  left: '24px',
  zIndex: 100,
  padding: '13px 24px',
  borderRadius: '12px',
  border: '1px solid rgba(217, 183, 121, 0.55)',
  background: 'rgba(50, 25, 35, 0.88)',
  color: '#F1D5A0',
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '1px',
  cursor: 'pointer',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  transition: 'all 0.3s ease',
}

export default CinemaScene