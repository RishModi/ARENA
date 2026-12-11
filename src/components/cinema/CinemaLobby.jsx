import { Suspense, useState } from 'react'

import {
  Text,
  RoundedBox,
  useTexture,
} from '@react-three/drei'

import * as THREE from 'three'

// ==========================================
// CINEMA MOVIE COLLECTION
// Poster files are loaded from /public/posters
// ==========================================

export const CINEMA_MOVIES = [
  {
    id: 'avengers-doomsday',
    title: 'AVENGERS: DOOMSDAY',
    genre: 'ACTION / SUPERHERO',
    language: 'English',
    duration: 'TBA',
    poster: 'public/Posters/avengers-doomsday.jpg',
    accent: '#65D8A0',
  },
  {
    id: 'ramayana',
    title: 'RAMAYANA',
    genre: 'EPIC / MYTHOLOGICAL',
    language: 'Hindi',
    duration: 'TBA',
    poster: 'public/Posters/ramayana.jpg',
    accent: '#E9B978',
  },
  {
    id: 'dhurandhar',
    title: 'DHURANDHAR',
    genre: 'ACTION / THRILLER',
    language: 'Hindi',
    duration: 'TBA',
    poster: 'public/Posters/dhurandhar.jpg',
    accent: '#F1A34A',
  },
  {
  id: 'animal',
  title: 'ANIMAL',
  genre: 'ACTION / DRAMA',
  language: 'HINDI',
  duration: '3h 19m',
  poster: 'public/Posters/Animal.jpg',
  accent: '#D9B779',
},
]

// ==========================================
// COLOUR PALETTE
// ==========================================

const COLORS = {
  burgundy: '#51252F',
  burgundyDark: '#321820',
  beige: '#D8C5A6',
  gold: '#D6B477',
  goldLight: '#F1D5A0',
  black: '#171719',
  white: '#F5EFE5',
}

// ==========================================
// MAIN LOBBY STRUCTURE
// ==========================================

function LobbyStructure() {
  return (
    <group>
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[32, 0.3, 26]} />
        <meshStandardMaterial color="#77716B" roughness={0.22} metalness={0.2} />
      </mesh>

      <mesh position={[0, 5, -12]}>
        <boxGeometry args={[32, 10, 0.5]} />
        <meshStandardMaterial color={COLORS.burgundyDark} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 15.8, 5, 0]}>
          <boxGeometry args={[0.5, 10, 24]} />
          <meshStandardMaterial color={COLORS.beige} />
        </mesh>
      ))}

      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} position={[-12 + i * 4, 5, -11.68]}>
          <boxGeometry args={[0.08, 8, 0.08]} />
          <meshStandardMaterial color={COLORS.gold} metalness={0.8} />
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

      {[-10, -5, 0, 5, 10].map((x) => (
        <mesh key={x} position={[x, 9.76, 0]}>
          <boxGeometry args={[0.07, 0.04, 22]} />
          <meshStandardMaterial
            color={COLORS.goldLight}
            emissive={COLORS.gold}
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}

      {[-10, -5, 0, 5, 10].map((x) => (
        <pointLight key={x} position={[x, 9.2, 0]} color="#FFE0B5" intensity={1.5} distance={13} />
      ))}
    </group>
  )
}

// ==========================================
// REAL MOVIE POSTER
// ==========================================

function MoviePoster({ movie, position, onMovieSelect }) {
  const [hovered, setHovered] = useState(false)
  const posterTexture = useTexture(movie.poster)

  posterTexture.colorSpace = THREE.SRGBColorSpace
  posterTexture.anisotropy = 8

  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation()
        onMovieSelect?.(movie)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
      scale={hovered ? 1.045 : 1}
    >
      {/* Premium outer frame */}
      <RoundedBox args={[3.8, 4.9, 0.3]} radius={0.16} smoothness={8} castShadow>
        <meshPhysicalMaterial
          color={hovered ? COLORS.gold : COLORS.black}
          metalness={0.8}
          roughness={0.23}
        />
      </RoundedBox>

      {/* Original poster artwork, kept at its portrait aspect ratio */}
      <mesh position={[0, 0, 0.17]}>
        <planeGeometry args={[3.05, 4.55]} />
        <meshBasicMaterial map={posterTexture} toneMapped={false} />
      </mesh>

      {/* Subtle glass sheen */}
      <mesh position={[0, 0, 0.185]}>
        <planeGeometry args={[3.05, 4.55]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={hovered ? 0.055 : 0.015} />
      </mesh>

      {/* Gold side accents */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 1.82, 0, 0.2]}>
          <boxGeometry args={[0.035, 4.5, 0.035]} />
          <meshBasicMaterial color={COLORS.goldLight} />
        </mesh>
      ))}

      {/* Selection hint appears on hover without covering the poster */}
      {hovered && (
        <group position={[0, -2.18, 0.24]}>
          <mesh>
            <planeGeometry args={[2.85, 0.42]} />
            <meshBasicMaterial color={COLORS.burgundy} transparent opacity={0.94} />
          </mesh>
          <Text
            position={[0, 0, 0.02]}
            fontSize={0.15}
            letterSpacing={0.12}
            anchorX="center"
            anchorY="middle"
            color="#FFFFFF"
          >
            SELECT MOVIE →
          </Text>
        </group>
      )}

      {hovered && (
        <pointLight position={[0, 0, 1.2]} color={movie.accent} intensity={1.5} distance={4} />
      )}

      {/* Movie title beneath the frame */}
      <Text
        position={[0, -2.82, 0.24]}
        fontSize={0.22}
        maxWidth={4.2}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color={COLORS.goldLight}
        letterSpacing={0.06}
        fontWeight="bold"
      >
        {movie.title}
      </Text>

      <Text
        position={[0, -3.15, 0.24]}
        fontSize={0.14}
        anchorX="center"
        anchorY="middle"
        color={COLORS.white}
        letterSpacing={0.1}
      >
        {movie.genre}
      </Text>
    </group>
  )
}

// ==========================================
// DIGITAL MOVIE POSTER WALL
// ==========================================

function MoviePosterWall({ onMovieSelect }) {
  // Automatically calculate positions for every movie.
  const spacing = 6.2

  return (
    <group>
      <Text
        position={[0, 9.05, -11.3]}
        fontSize={0.48}
        letterSpacing={0.22}
        anchorX="center"
        anchorY="middle"
        color={COLORS.goldLight}
      >
        NOW SHOWING
      </Text>

      <Text
        position={[0, 8.55, -11.3]}
        fontSize={0.17}
        letterSpacing={0.3}
        anchorX="center"
        anchorY="middle"
        color={COLORS.white}
      >
        CHOOSE YOUR NEXT CINEMATIC EXPERIENCE
      </Text>

      {CINEMA_MOVIES.map((movie, index) => {
        const x =
          (index - (CINEMA_MOVIES.length - 1) / 2) * spacing

        return (
          <MoviePoster
            key={movie.id}
            movie={movie}
            position={[x, 5.8, -11.3]}
            onMovieSelect={onMovieSelect}
          />
        )
      })}
    </group>
  )
}

// ==========================================
// PREMIUM TICKET COUNTER
// ==========================================

function TicketCounter() {
  return (
    <group position={[0, 0, -6]}>
      <RoundedBox args={[14, 1.5, 2.2]} radius={0.18} smoothness={5} position={[0, 1, 0]} castShadow>
        <meshStandardMaterial color={COLORS.burgundy} roughness={0.3} metalness={0.35} />
      </RoundedBox>

      <RoundedBox args={[14.3, 0.22, 2.35]} radius={0.1} smoothness={4} position={[0, 1.85, 0]}>
        <meshStandardMaterial color={COLORS.beige} roughness={0.2} metalness={0.25} />
      </RoundedBox>

      <mesh position={[0, 1.1, 1.12]}>
        <boxGeometry args={[13.6, 0.09, 0.05]} />
        <meshStandardMaterial color={COLORS.goldLight} emissive={COLORS.gold} emissiveIntensity={1.2} />
      </mesh>

      <Text position={[0, 1.35, 1.16]} fontSize={0.4} color={COLORS.goldLight} anchorX="center" anchorY="middle" letterSpacing={0.15}>
        TICKETS & EXPERIENCE
      </Text>

      {[-4.5, -1.5, 1.5, 4.5].map((x) => (
        <group key={x} position={[x, 2.5, -0.25]}>
          <mesh>
            <boxGeometry args={[1.3, 0.8, 0.12]} />
            <meshStandardMaterial color="#111A20" metalness={0.5} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.07]}>
            <boxGeometry args={[1.12, 0.62, 0.025]} />
            <meshStandardMaterial color="#263E4B" emissive="#183342" emissiveIntensity={0.8} />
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
      <pointLight position={[0, 7, 2]} color="#FFD8A4" intensity={3} distance={25} />
      <pointLight position={[0, 5, -10]} color="#E4B5A0" intensity={2} distance={15} />
    </group>
  )
}

// ==========================================
// FINAL CINEMA LOBBY
// ==========================================

export default function CinemaLobby({ onMovieSelect }) {
  return (
    <group>
      <LobbyStructure />
      <LobbyCeiling />
      {/* Load poster textures independently so a slow poster never blocks the ticket counter. */}
      <Suspense fallback={null}>
        <MoviePosterWall onMovieSelect={onMovieSelect} />
      </Suspense>

      {/* Keep the ticket counter outside poster loading suspense. */}
      <TicketCounter />
      <LobbyLighting />
    </group>
  )
}