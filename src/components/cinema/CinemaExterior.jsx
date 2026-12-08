import { Text, RoundedBox } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'

// ======================================================
// MATERIAL PALETTE
// ======================================================

const MAT = {
  burgundy: '#51252F',
  burgundyDark: '#351820',
  burgundyLight: '#713C46',
  beige: '#D8C5A6',
  beigeLight: '#E9D9BE',
  stone: '#B9A991',
  stoneDark: '#71675B',
  gold: '#C9A66B',
  goldLight: '#F3D9A0',
  glass: '#263B43',
  glassLight: '#78949A',
  black: '#101214',
  metal: '#77716A',
  pavement: '#343536',
}

// ======================================================
// REUSABLE MATERIALS
// ======================================================

function MetalMaterial({ color = MAT.gold }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={0.85}
      roughness={0.25}
    />
  )
}

function GlassMaterial() {
  return (
    <meshPhysicalMaterial
      color={MAT.glass}
      metalness={0.35}
      roughness={0.12}
      transmission={0.15}
      transparent
      opacity={0.88}
      clearcoat={1}
    />
  )
}

// ======================================================
// METAL RODS — ENTRANCE SIGN SUPPORTS
// ======================================================

function MetalRod({ start, end, radius = 0.1 }) {
  const { position, quaternion, length } = useMemo(() => {
    const from = new THREE.Vector3(...start)
    const to = new THREE.Vector3(...end)

    const direction = new THREE.Vector3().subVectors(to, from)
    const length = direction.length()

    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    )

    const midpoint = new THREE.Vector3()
      .addVectors(from, to)
      .multiplyScalar(0.5)

    return {
      position: midpoint.toArray(),
      quaternion,
      length,
    }
  }, [start, end])

  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[radius, radius, length, 20]} />
      <meshStandardMaterial
        color={MAT.gold}
        metalness={0.95}
        roughness={0.2}
      />
    </mesh>
  )
}

// ======================================================
// MAIN BUILDING STRUCTURE
// ======================================================

function MainStructure() {
  return (
    <group>
      {/* Main building */}
      <RoundedBox
        args={[27, 11, 15]}
        radius={0.35}
        smoothness={4}
        position={[0, 5.5, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={MAT.beige}
          roughness={0.82}
        />
      </RoundedBox>

      {/* Upper burgundy architectural band */}
      <RoundedBox
        args={[27.4, 4.2, 15.3]}
        radius={0.25}
        smoothness={4}
        position={[0, 9.1, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={MAT.burgundy}
          roughness={0.72}
        />
      </RoundedBox>

      {/* Lower burgundy side wings */}
      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[5.5, 6.2, 15.2]}
          radius={0.18}
          smoothness={4}
          position={[side * 10.75, 3.2, 0]}
          castShadow
        >
          <meshStandardMaterial color={MAT.burgundyDark} />
        </RoundedBox>
      ))}

      {/* Front beige architectural frame */}
      <mesh position={[0, 5.7, 7.58]} castShadow>
        <boxGeometry args={[17, 7.8, 0.35]} />
        <meshStandardMaterial color={MAT.beigeLight} />
      </mesh>

      {/* Upper front burgundy fascia */}
      <mesh position={[0, 9.1, 7.85]}>
        <boxGeometry args={[27.5, 2.1, 0.4]} />
        <meshStandardMaterial color={MAT.burgundyDark} />
      </mesh>

      {/* Roof ledge */}
      <mesh position={[0, 11.15, 0]}>
        <boxGeometry args={[28, 0.35, 16]} />
        <meshStandardMaterial color={MAT.beigeLight} />
      </mesh>

      {/* Side architectural trim */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 13.55, 5.5, 0]}
        >
          <boxGeometry args={[0.25, 10.8, 15.2]} />
          <meshStandardMaterial color={MAT.gold} metalness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

// ======================================================
// FACADE PANELS
// ======================================================

function StonePanels() {
  return (
    <group>
      {/* Front vertical decorative panels */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh
          key={i}
          position={[-11.8 + i * 2.95, 5.7, 7.82]}
        >
          <boxGeometry args={[0.055, 7.5, 0.06]} />
          <meshStandardMaterial
            color={MAT.gold}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Horizontal facade trims */}
      {[2.4, 3.0, 8.0].map((y) => (
        <mesh key={y} position={[0, y, 7.85]}>
          <boxGeometry args={[27, 0.12, 0.12]} />
          <meshStandardMaterial color={MAT.gold} metalness={0.7} />
        </mesh>
      ))}

      {/* Side wall trim */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[2.2, 4.5, 6.8, 9.1].map((y) => (
            <mesh
              key={y}
              position={[side * 13.62, y, 0]}
            >
              <boxGeometry args={[0.12, 0.09, 14]} />
              <meshStandardMaterial color={MAT.gold} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

// ======================================================
// VERTICAL ARCHITECTURAL FINS
// ======================================================

function VerticalFins() {
  return (
    <group>
      {Array.from({ length: 13 }).map((_, i) => {
        const x = -12 + i * 2

        return (
          <group key={i} position={[x, 8.5, 7.95]}>
            <mesh castShadow>
              <boxGeometry args={[0.32, 5.1, 0.5]} />
              <meshStandardMaterial
                color={MAT.beigeLight}
                metalness={0.25}
                roughness={0.4}
              />
            </mesh>

            <mesh position={[0.17, 0, 0.02]}>
              <boxGeometry args={[0.045, 5.05, 0.53]} />
              <meshStandardMaterial
                color={MAT.goldLight}
                emissive={MAT.gold}
                emissiveIntensity={0.7}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

// ======================================================
// MAIN PVR CINEMAS SIGN
// ======================================================

function PVRSign() {
  return (
    <group position={[0, 10.15, 8.2]}>
      {/* Sign background */}
      <RoundedBox
        args={[9.8, 1.65, 0.42]}
        radius={0.12}
        smoothness={4}
        castShadow
      >
        <meshStandardMaterial
          color={MAT.burgundyDark}
          metalness={0.45}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Outer gold frame */}
      <mesh position={[0, 0, 0.24]}>
        <boxGeometry args={[9.65, 1.5, 0.035]} />
        <meshStandardMaterial
          color={MAT.gold}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Sign lettering */}
      <Text
        position={[0, 0.12, 0.29]}
        fontSize={0.88}
        color={MAT.goldLight}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
        outlineWidth={0.012}
        outlineColor="#6B4A24"
      >
        PVR
      </Text>

      <Text
        position={[0, -0.48, 0.29]}
        fontSize={0.28}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.3}
      >
        CINEMAS
      </Text>

      {/* Back illumination panel */}
      <mesh position={[0, 0, -0.25]}>
        <boxGeometry args={[10.2, 1.9, 0.1]} />
        <meshStandardMaterial
          color={MAT.gold}
          emissive={MAT.gold}
          emissiveIntensity={0.45}
        />
      </mesh>
    </group>
  )
}

// ======================================================
// ENTRANCE SIGN SUPPORT STRUCTURE
// ======================================================

function SignSupportStructure() {
  return (
    <group>
      {/* Two grand entrance pillars */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 4.5, 0, 10.1]}>
          <RoundedBox
            args={[0.8, 5.7, 0.9]}
            radius={0.12}
            smoothness={4}
            position={[0, 2.85, 0]}
            castShadow
          >
            <meshStandardMaterial
              color={MAT.beigeLight}
              metalness={0.3}
              roughness={0.35}
            />
          </RoundedBox>

          <mesh position={[0, 2.85, 0.48]}>
            <boxGeometry args={[0.09, 5.3, 0.04]} />
            <meshStandardMaterial
              color={MAT.goldLight}
              emissive={MAT.gold}
              emissiveIntensity={1.1}
            />
          </mesh>

          {/* Pillar base */}
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[1.15, 0.4, 1.2]} />
            <meshStandardMaterial color={MAT.gold} metalness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Large horizontal rods joining pillars to sign board */}
      <MetalRod
        start={[-4.5, 5.8, 10.1]}
        end={[4.5, 5.8, 10.1]}
        radius={0.16}
      />

      <MetalRod
        start={[-4.5, 6.6, 10.1]}
        end={[4.5, 6.6, 10.1]}
        radius={0.11}
      />

      {/* Diagonal supports */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <MetalRod
            start={[side * 4.5, 5.8, 10.1]}
            end={[side * 3.3, 7.4, 9.1]}
            radius={0.13}
          />

          <MetalRod
            start={[side * 4.5, 6.6, 10.1]}
            end={[side * 3.3, 7.4, 9.1]}
            radius={0.09}
          />
        </group>
      ))}
    </group>
  )
}

// ======================================================
// HORIZONTAL MOVIE POSTER DISPLAYS
// ======================================================

function PosterDisplay({ position }) {
  return (
    <group position={position}>
      {/* Outer frame */}
      <RoundedBox
        args={[5.3, 2.8, 0.32]}
        radius={0.1}
        smoothness={4}
        castShadow
      >
        <meshStandardMaterial
          color={MAT.gold}
          metalness={0.85}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Poster screen */}
      <mesh position={[0, 0, 0.19]}>
        <boxGeometry args={[5.02, 2.52, 0.035]} />
        <meshStandardMaterial
          color="#29252B"
          emissive="#33242A"
          emissiveIntensity={0.35}
          roughness={0.35}
        />
      </mesh>

      {/* Decorative placeholder-free display lettering */}
      <Text
        position={[0, 0.2, 0.23]}
        fontSize={0.32}
        color={MAT.goldLight}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
      >
        NOW SHOWING
      </Text>

      <mesh position={[0, -0.75, 0.24]}>
        <boxGeometry args={[3.8, 0.035, 0.025]} />
        <meshStandardMaterial
          color={MAT.gold}
          emissive={MAT.gold}
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Side supports */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 2.45, 0, -0.15]}>
          <boxGeometry args={[0.12, 3.1, 0.18]} />
          <meshStandardMaterial color={MAT.gold} metalness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function MoviePosterDisplays() {
  return (
    <group>
      <PosterDisplay position={[-6.7, 7.4, 8.35]} />
      <PosterDisplay position={[6.7, 7.4, 8.35]} />
    </group>
  )
}

// ======================================================
// GLASS LOBBY
// ======================================================

function GlassLobby() {
  return (
    <group>
      {/* Glass entrance wall */}
      <mesh position={[0, 2.8, 7.85]}>
        <boxGeometry args={[8, 5.3, 0.16]} />
        <meshPhysicalMaterial
          color={MAT.glassLight}
          metalness={0.35}
          roughness={0.12}
          transmission={0.2}
          transparent
          opacity={0.82}
          clearcoat={1}
        />
      </mesh>

      {/* Glass divisions */}
      {[-3, -1.5, 0, 1.5, 3].map((x) => (
        <mesh key={x} position={[x, 2.8, 7.98]}>
          <boxGeometry args={[0.07, 5.2, 0.08]} />
          <meshStandardMaterial color={MAT.gold} metalness={0.8} />
        </mesh>
      ))}

      {/* Entrance doors */}
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 2.4, 8.06]}>
          <boxGeometry args={[1.15, 4.2, 0.08]} />
          <meshPhysicalMaterial
            color="#9AB3B4"
            metalness={0.3}
            roughness={0.12}
            transmission={0.4}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}

      {/* Door handles */}
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x + (x < 0 ? 0.4 : -0.4), 2.4, 8.15]}>
          <cylinderGeometry args={[0.035, 0.035, 0.8, 12]} />
          <meshStandardMaterial color={MAT.goldLight} metalness={0.9} />
        </mesh>
      ))}

      {/* Lobby warm interior glow */}
      <pointLight
        position={[0, 3.3, 9]}
        color="#FFD6A0"
        intensity={2.5}
        distance={12}
      />
    </group>
  )
}

// ======================================================
// ENTRANCE CANOPY
// ======================================================

function EntranceCanopy() {
  return (
    <group>
      {/* Main canopy */}
      <RoundedBox
        args={[12, 0.55, 4.4]}
        radius={0.16}
        smoothness={4}
        position={[0, 5.8, 10.3]}
        castShadow
      >
        <meshStandardMaterial
          color={MAT.burgundyDark}
          metalness={0.5}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Gold canopy edge */}
      <mesh position={[0, 5.48, 12.45]}>
        <boxGeometry args={[12.1, 0.12, 0.12]} />
        <meshStandardMaterial color={MAT.gold} metalness={0.9} />
      </mesh>

      {/* Canopy ceiling lights */}
      {Array.from({ length: 9 }).map((_, i) => (
        <group key={i} position={[-5.2 + i * 1.3, 5.48, 10.3]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.05, 16]} />
            <meshStandardMaterial
              color="#FFF0CC"
              emissive="#FFD28A"
              emissiveIntensity={2}
            />
          </mesh>

          <pointLight
            position={[0, -0.15, 0]}
            color="#FFD7A0"
            intensity={0.35}
            distance={3}
          />
        </group>
      ))}
    </group>
  )
}

// ======================================================
// SIDE EMERGENCY EXIT DOORS
// ======================================================

function EmergencyExits() {
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 13.65, 0, -2]}>
          <mesh position={[0, 2.2, 0]}>
            <boxGeometry args={[0.12, 4.2, 2]} />
            <meshStandardMaterial color={MAT.burgundyDark} />
          </mesh>

          <mesh position={[side * 0.08, 2.1, 0]}>
            <boxGeometry args={[0.16, 3.7, 1.25]} />
            <meshStandardMaterial color={MAT.glass} metalness={0.4} />
          </mesh>

          <Text
            position={[side * 0.15, 4.5, 0]}
            rotation={[0, side === 1 ? Math.PI / 2 : -Math.PI / 2, 0]}
            fontSize={0.28}
            color="#F5E6C8"
            anchorX="center"
          >
            EXIT
          </Text>
        </group>
      ))}
    </group>
  )
}

// ======================================================
// REALISTIC-STYLE RANGE ROVER INSPIRED SUV
// ======================================================

function LuxurySUV({
  position = [0, 0, 0],
  color = '#B8A58A',
  rotation = 0,
}) {
  const tireMaterial = '#111315'
  const wheelMetal = '#92989B'

  return (
    <group position={position} rotation={[0, rotation, 0]}>

      {/* Main lower body */}
      <RoundedBox
        args={[2.45, 0.95, 4.9]}
        radius={0.25}
        smoothness={5}
        position={[0, 1.15, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={color}
          metalness={0.65}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Bonnet */}
      <RoundedBox
        args={[2.35, 0.35, 1.5]}
        radius={0.12}
        smoothness={4}
        position={[0, 1.72, 1.45]}
        castShadow
      >
        <meshStandardMaterial color={color} metalness={0.65} roughness={0.28} />
      </RoundedBox>

      {/* Rear body section */}
      <RoundedBox
        args={[2.35, 0.42, 1.2]}
        radius={0.1}
        smoothness={4}
        position={[0, 1.65, -1.65]}
        castShadow
      >
        <meshStandardMaterial color={color} metalness={0.65} roughness={0.28} />
      </RoundedBox>

      {/* Cabin */}
      <RoundedBox
        args={[2.08, 1.15, 2.65]}
        radius={0.3}
        smoothness={5}
        position={[0, 2.1, -0.25]}
        castShadow
      >
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.3} />
      </RoundedBox>

      {/* Panoramic black roof */}
      <RoundedBox
        args={[1.95, 0.12, 2.48]}
        radius={0.13}
        smoothness={4}
        position={[0, 2.72, -0.25]}
      >
        <meshStandardMaterial
          color="#090C0F"
          metalness={0.7}
          roughness={0.18}
        />
      </RoundedBox>

      {/* Front windshield */}
      <mesh position={[0, 2.17, 1.02]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[1.88, 0.88, 0.06]} />
        <meshPhysicalMaterial
          color="#15242A"
          metalness={0.55}
          roughness={0.1}
          transparent
          opacity={0.93}
        />
      </mesh>

      {/* Rear windshield */}
      <mesh position={[0, 2.17, -1.54]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[1.85, 0.78, 0.06]} />
        <meshPhysicalMaterial color="#15242A" metalness={0.5} roughness={0.1} />
      </mesh>

      {/* Side windows */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[-0.95, 0, 0.83].map((z) => (
            <mesh
              key={z}
              position={[side * 1.055, 2.15, z]}
            >
              <boxGeometry args={[0.045, 0.72, 0.7]} />
              <meshPhysicalMaterial
                color="#142228"
                metalness={0.5}
                roughness={0.12}
                transparent
                opacity={0.95}
              />
            </mesh>
          ))}

          {/* Side window chrome trim */}
          <mesh position={[side * 1.09, 2.53, -0.15]}>
            <boxGeometry args={[0.035, 0.045, 2.1]} />
            <meshStandardMaterial color="#B8BFC0" metalness={0.9} />
          </mesh>

          {/* Side mirrors */}
          <RoundedBox
            args={[0.22, 0.18, 0.35]}
            radius={0.06}
            smoothness={3}
            position={[side * 1.25, 2.0, 0.85]}
          >
            <meshStandardMaterial color="#171A1D" metalness={0.6} />
          </RoundedBox>

          {/* Door handles */}
          {[-0.7, 0.5].map((z) => (
            <mesh key={z} position={[side * 1.24, 1.55, z]}>
              <boxGeometry args={[0.035, 0.07, 0.32]} />
              <meshStandardMaterial color="#C5C8C8" metalness={0.9} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Front grille */}
      <RoundedBox
        args={[1.15, 0.55, 0.12]}
        radius={0.08}
        smoothness={4}
        position={[0, 1.15, 2.48]}
      >
        <meshStandardMaterial color="#111416" metalness={0.7} roughness={0.3} />
      </RoundedBox>

      {/* Vertical grille slats */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[-0.48 + i * 0.12, 1.15, 2.55]}>
          <boxGeometry args={[0.035, 0.42, 0.035]} />
          <meshStandardMaterial color="#AEB3B3" metalness={0.95} />
        </mesh>
      ))}

      {/* Front LED headlights */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <RoundedBox
            args={[0.48, 0.17, 0.1]}
            radius={0.04}
            smoothness={3}
            position={[side * 0.85, 1.62, 2.48]}
          >
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#EAF7FF"
              emissiveIntensity={2.5}
            />
          </RoundedBox>

          {/* Rear vertical lights */}
          <mesh position={[side * 0.99, 1.5, -2.47]}>
            <boxGeometry args={[0.14, 0.65, 0.08]} />
            <meshStandardMaterial
              color="#A81721"
              emissive="#C20D19"
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      ))}

      {/* Front and rear bumpers */}
      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[2.3, 0.3, 0.22]}
          radius={0.06}
          smoothness={3}
          position={[0, 0.85, side * 2.43]}
        >
          <meshStandardMaterial color="#171A1D" metalness={0.5} />
        </RoundedBox>
      ))}

      {/* Wheels */}
      {[-1, 1].map((side) =>
        [-1.55, 1.55].map((z) => (
          <group
            key={`${side}-${z}`}
            position={[side * 1.23, 0.75, z]}
            rotation={[0, 0, Math.PI / 2]}
          >
            {/* Tire */}
            <mesh castShadow>
              <cylinderGeometry args={[0.55, 0.55, 0.3, 32]} />
              <meshStandardMaterial
                color={tireMaterial}
                roughness={0.92}
              />
            </mesh>

            {/* Alloy wheel */}
            <mesh position={[0, side * 0.17, 0]}>
              <cylinderGeometry args={[0.37, 0.37, 0.035, 32]} />
              <meshStandardMaterial
                color={wheelMetal}
                metalness={0.95}
                roughness={0.22}
              />
            </mesh>

            {/* Wheel hub */}
            <mesh position={[0, side * 0.2, 0]}>
              <cylinderGeometry args={[0.13, 0.13, 0.045, 20]} />
              <meshStandardMaterial color="#202428" metalness={0.9} />
            </mesh>

            {/* Alloy spokes */}
            {Array.from({ length: 10 }).map((_, i) => (
              <mesh
                key={i}
                position={[
                  Math.cos((i * Math.PI * 2) / 10) * 0.23,
                  side * 0.195,
                  Math.sin((i * Math.PI * 2) / 10) * 0.23,
                ]}
                rotation={[0, -(i * Math.PI * 2) / 10, 0]}
              >
                <boxGeometry args={[0.055, 0.035, 0.38]} />
                <meshStandardMaterial
                  color="#C3C7C8"
                  metalness={0.95}
                  roughness={0.2}
                />
              </mesh>
            ))}
          </group>
        ))
      )}
    </group>
  )
}

// ======================================================
// PARKING COMPOUND
// ======================================================

function CinemaParking() {
  return (
    <group>
      {/* Parking surface */}
      <mesh
        position={[0, 0.03, 22]}
        receiveShadow
      >
        <boxGeometry args={[46, 0.08, 22]} />
        <meshStandardMaterial
          color={MAT.pavement}
          roughness={0.35}
          metalness={0.15}
        />
      </mesh>

      {/* Parking bay markings */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          position={[-16 + i * 4.5, 0.09, 21]}
        >
          <boxGeometry args={[0.055, 0.015, 8]} />
          <meshStandardMaterial color="#E8E1D2" />
        </mesh>
      ))}

      {/* SUVs */}
      <LuxurySUV
        position={[-10, 0.1, 21]}
        color="#B7A58A"
        rotation={-0.08}
      />

      <LuxurySUV
        position={[0, 0.1, 21]}
        color="#292D30"
        rotation={0.04}
      />

      <LuxurySUV
        position={[10, 0.1, 21]}
        color="#C4B49B"
        rotation={-0.06}
      />

      {/* Parking bollards */}
      {[-14, -7, 0, 7, 14].map((x) => (
        <group key={x} position={[x, 0, 14]}>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.12, 0.16, 1.1, 16]} />
            <meshStandardMaterial color={MAT.gold} metalness={0.8} />
          </mesh>

          <mesh position={[0, 1.12, 0]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial
              color="#FFF1D1"
              emissive="#FFD58A"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// ======================================================
// EXTERIOR LIGHTING
// ======================================================

function ExteriorLighting() {
  return (
    <group>
      {/* Main facade lights */}
      {Array.from({ length: 9 }).map((_, i) => (
        <pointLight
          key={i}
          position={[-12 + i * 3, 9.5, 9.5]}
          color="#FFD7A0"
          intensity={1.1}
          distance={7}
        />
      ))}

      {/* Entrance lighting */}
      <pointLight
        position={[0, 5.3, 12]}
        color="#FFE1B5"
        intensity={3}
        distance={14}
      />

      {/* Side wall lights */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[-4, 0, 4].map((z) => (
            <pointLight
              key={z}
              position={[side * 13.8, 5, z]}
              color="#E9C58B"
              intensity={1.1}
              distance={5}
            />
          ))}
        </group>
      ))}

      {/* Forecourt lights */}
      {[-17, 17].map((x) => (
        <group key={x} position={[x, 0, 18]}>
          <mesh position={[0, 3.5, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 7, 12]} />
            <meshStandardMaterial color="#252629" metalness={0.8} />
          </mesh>

          <mesh position={[0, 7.1, 0]}>
            <boxGeometry args={[0.8, 0.16, 0.3]} />
            <meshStandardMaterial
              color="#FFF0D2"
              emissive="#FFD18A"
              emissiveIntensity={2}
            />
          </mesh>

          <pointLight
            position={[0, 6.8, 0]}
            color="#FFE0B2"
            intensity={2}
            distance={18}
          />
        </group>
      ))}
    </group>
  )
}

// ======================================================
// FINAL CINEMA EXTERIOR
// ======================================================

export default function CinemaExterior() {
  return (
    <group>
      <MainStructure />
      <StonePanels />
      <VerticalFins />


      <MoviePosterDisplays />
      <GlassLobby />
      <EntranceCanopy />
      <EmergencyExits />

      <CinemaParking />
      <ExteriorLighting />
    </group>
  )
}