import { useEffect, useRef, useState } from 'react'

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
// CINEMA CAMERA TRANSITION
// ==========================================

function CinemaCameraTransition({ view, controlsRef }) {
  const initialized = useRef(false)
  const previousView = useRef(view)
  const transitionActive = useRef(false)

  const exteriorPosition = useRef(
    new THREE.Vector3(0, 16, 49)
  )

  const exteriorTarget = useRef(
    new THREE.Vector3(0, 5, 5)
  )

  const lobbyPosition = useRef(
    new THREE.Vector3(0, 4, 4)
  )

  const lobbyTarget = useRef(
    new THREE.Vector3(0, 2, -5)
  )

  // Start transition only when the view changes
  useEffect(() => {
    if (previousView.current === view) return

    previousView.current = view
    transitionActive.current = true

    if (controlsRef.current) {
      controlsRef.current.enabled = false
    }
  }, [view, controlsRef])

  useFrame(({ camera }) => {
    const controls = controlsRef.current

    if (!controls) return

    // Set initial camera target once
    if (!initialized.current) {
      controls.target.set(0, 5, 5)
      controls.update()

      initialized.current = true
      return
    }

    // IMPORTANT: Do not move the camera after transition ends
    if (!transitionActive.current) return

    const destinationPosition =
      view === 'lobby'
        ? lobbyPosition.current
        : exteriorPosition.current

    const destinationTarget =
      view === 'lobby'
        ? lobbyTarget.current
        : exteriorTarget.current

    // Smooth camera movement
    camera.position.lerp(destinationPosition, 0.055)

    controls.target.lerp(destinationTarget, 0.055)

    controls.update()

    // Check whether transition is complete
    const positionReached =
      camera.position.distanceTo(destinationPosition) < 0.025

    const targetReached =
      controls.target.distanceTo(destinationTarget) < 0.025

    if (positionReached && targetReached) {
      camera.position.copy(destinationPosition)

      controls.target.copy(destinationTarget)

      transitionActive.current = false

      // Give control back to the user
      controls.enabled = true

      controls.update()
    }
  })

  return null
}


// ==========================================
// CINEMA SCENE
// ==========================================

function CinemaScene() {
  const controlsRef = useRef()

  const [view, setView] = useState('exterior')

  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        position: 'relative',
        overflow: 'hidden',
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
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >

        {/* EXTERIOR */}

        {view === 'exterior' && <CinemaModel />}


        {/* INTERIOR LOBBY */}

        {view === 'lobby' && (
          <>
            <color
              attach="background"
              args={['#29272A']}
            />

            <fog
              attach="fog"
              args={['#29272A', 35, 85]}
            />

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

            <group scale={[0.65, 0.75, 0.55]}>
              <CinemaLobby />
            </group>
          </>
        )}


        {/* CAMERA TRANSITION */}

        <CinemaCameraTransition
          view={view}
          controlsRef={controlsRef}
        />


        {/* 360 DEGREE ORBIT CONTROLS */}

        <OrbitControls
          ref={controlsRef}
          makeDefault

          enableRotate={true}
          enablePan={false}
          enableZoom={true}

          enableDamping={true}
          dampingFactor={0.06}

          minDistance={3}
          maxDistance={65}

          // Vertical viewing range
          minPolarAngle={0.08}
          maxPolarAngle={Math.PI * 0.75}

          // UNRESTRICTED HORIZONTAL ROTATION
          minAzimuthAngle={-Infinity}
          maxAzimuthAngle={Infinity}
        />

      </Canvas>


      {/* NAVIGATION BUTTON */}

      <button
        onClick={() => {
          setView((current) =>
            current === 'exterior'
              ? 'lobby'
              : 'exterior'
          )
        }}
        style={{
          position: 'absolute',
          bottom: '35px',
          left: '50%',
          transform: 'translateX(-50%)',

          padding: '15px 34px',

          border: '1px solid rgba(233,204,145,0.7)',
          borderRadius: '8px',

          background: 'rgba(50,25,35,0.92)',
          color: '#F1D6A5',

          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '2px',

          cursor: 'pointer',
          zIndex: 10,

          backdropFilter: 'blur(15px)',
          whiteSpace: 'nowrap',
        }}
      >
        {view === 'exterior'
          ? 'ENTER CINEMA →'
          : '← BACK TO EXTERIOR'}

      </button>

    </div>
  )
}

export default CinemaScene