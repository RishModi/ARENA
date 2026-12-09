import { useState } from 'react'

import {
  Text,
  RoundedBox,
} from '@react-three/drei'

// ==========================================
// CINEMA MOVIE COLLECTION
// ==========================================

export const CINEMA_MOVIES = [
  {
    id: 'movie-1',
    title: 'BEYOND THE STARS',
    genre: 'SCI-FI ADVENTURE',
    language: 'English',
    duration: '2h 24m',
    colors: ['#182D48', '#39718A'],
    accent: '#E8C68B',
  },
  {
    id: 'movie-2',
    title: 'THE LAST KINGDOM',
    genre: 'EPIC DRAMA',
    language: 'Hindi',
    duration: '2h 42m',
    colors: ['#48232C', '#A65B43'],
    accent: '#E9B978',
  },
  {
    id: 'movie-3',
    title: 'MIDNIGHT',
    genre: 'MYSTERY THRILLER',
    language: 'English',
    duration: '2h 08m',
    colors: ['#20212F', '#62516E'],
    accent: '#C7A8E8',
  },
  {
    id: 'movie-4',
    title: 'MONSOON',
    genre: 'ROMANTIC DRAMA',
    language: 'Hindi',
    duration: '2h 15m',
    colors: ['#294B49', '#8DAA83'],
    accent: '#E8D1A4',
  },
  {
    id: 'movie-5',
    title: 'THE GRAND JOURNEY',
    genre: 'ADVENTURE',
    language: 'English',
    duration: '2h 31m',
    colors: ['#593B26', '#B98752'],
    accent: '#F1D5A0',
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

        <meshStandardMaterial
          color={COLORS.burgundyDark}
        />
      </mesh>

      {/* Side walls */}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 15.8, 5, 0]}
        >
          <boxGeometry args={[0.5, 10, 24]} />

          <meshStandardMaterial
            color={COLORS.beige}
          />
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

        <meshStandardMaterial
          color="#292426"
        />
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
// DIGITAL MOVIE POSTER
// ==========================================

function MoviePoster({
  movie,
  position,
  onMovieSelect,
}) {
  const [hovered, setHovered] = useState(false)

  const [background, accent] = movie.colors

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

      {/* Outer premium frame */}

      <RoundedBox
        args={[3.8, 4.9, 0.3]}
        radius={0.16}
        smoothness={8}
        castShadow
      >
        <meshPhysicalMaterial
          color={hovered ? COLORS.gold : COLORS.black}
          metalness={0.8}
          roughness={0.23}
        />
      </RoundedBox>

      {/* Poster background */}

      <mesh position={[0, 0, 0.17]}>
        <planeGeometry args={[3.48, 4.58]} />

        <meshBasicMaterial color={background} />
      </mesh>

      {/* Cinematic artwork circle */}

      <mesh position={[0, 0.7, 0.2]}>
        <circleGeometry args={[1.12, 48]} />

        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.72}
        />
      </mesh>

      {/* Inner artwork */}

      <mesh position={[0, 0.7, 0.21]}>
        <circleGeometry args={[0.76, 48]} />

        <meshBasicMaterial
          color={background}
        />
      </mesh>

      {/* Decorative cinematic object */}

      <mesh
        position={[0, 0.7, 0.23]}
        rotation={[0, 0, Math.PI / 4]}
      >
        <ringGeometry args={[0.35, 0.44, 48]} />

        <meshBasicMaterial
          color={accent}
        />
      </mesh>

      {/* Top category label */}

      <Text
        position={[0, 1.92, 0.23]}
        fontSize={0.14}
        letterSpacing={0.18}
        anchorX="center"
        anchorY="middle"
        color={movie.accent}
      >
        {movie.genre}
      </Text>

      {/* Movie title */}

      <Text
        position={[0, -0.65, 0.24]}
        fontSize={0.27}
        maxWidth={3.15}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#FFFFFF"
        letterSpacing={0.045}
        fontWeight="bold"
      >
        {movie.title}
      </Text>

      {/* Language */}

      <Text
        position={[0, -1.18, 0.24]}
        fontSize={0.15}
        anchorX="center"
        anchorY="middle"
        color="#E9D9C5"
      >
        {movie.language}
      </Text>

      {/* Bottom selection label */}

      <mesh position={[0, -2.02, 0.24]}>
        <planeGeometry args={[3.1, 0.43]} />

        <meshBasicMaterial
          color={hovered ? '#A67D47' : '#542638'}
        />
      </mesh>

      <Text
        position={[0, -2.02, 0.26]}
        fontSize={0.15}
        letterSpacing={0.12}
        anchorX="center"
        anchorY="middle"
        color="#FFFFFF"
      >
        {hovered ? 'SELECT MOVIE →' : 'NOW SHOWING'}
      </Text>

      {/* Gold border lighting */}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 1.82, 0, 0.2]}
        >
          <boxGeometry args={[0.035, 4.5, 0.035]} />

          <meshBasicMaterial
            color={COLORS.goldLight}
          />
        </mesh>
      ))}

      {/* Hover illumination */}

      {hovered && (
        <pointLight
          position={[0, 0, 1.2]}
          color={movie.accent}
          intensity={2}
          distance={4}
        />
      )}

    </group>
  )
}

// ==========================================
// DIGITAL MOVIE POSTER WALL
// ==========================================

function MoviePosterWall({ onMovieSelect }) {
  const positions = [-11, -5.5, 0, 5.5, 11]

  return (
    <group>

      {/* Heading above posters */}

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

      {/* Subtitle */}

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

      {/* Five movie posters */}

      {CINEMA_MOVIES.map((movie, index) => (
        <MoviePoster
          key={movie.id}
          movie={movie}
          position={[
            positions[index],
            5.8,
            -11.3,
          ]}
          onMovieSelect={onMovieSelect}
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
        <group
          key={x}
          position={[x, 2.5, -0.25]}
        >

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

            <meshStandardMaterial
              color={COLORS.gold}
            />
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

export default function CinemaLobby({
  onMovieSelect,
}) {
  return (
    <group>

      <LobbyStructure />

      <LobbyCeiling />

      {/* New interactive movie display wall */}

      <MoviePosterWall
        onMovieSelect={onMovieSelect}
      />

      {/* Existing reception counter */}

      <TicketCounter />

      <LobbyLighting />

    </group>
  )
}