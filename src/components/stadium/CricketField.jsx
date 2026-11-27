import { useMemo } from 'react'
import * as THREE from 'three'

// ==========================================
// CRICKET WICKET
// ==========================================

function CricketWicket({ z }) {
  const stumpPositions = [-0.12, 0, 0.12]

  return (
    <group position={[0, 0, z]}>
      {/* Three wooden stumps */}
      {stumpPositions.map((x) => (
        <mesh
          key={x}
          position={[x, 0.19, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.035, 0.035, 0.32, 12]} />
          <meshStandardMaterial
            color="#f0dfb8"
            roughness={0.65}
          />
        </mesh>
      ))}

      {/* Two bails */}
      {[-0.06, 0.06].map((x) => (
        <mesh
          key={x}
          position={[x, 0.365, 0]}
          castShadow
        >
          <boxGeometry args={[0.13, 0.035, 0.045]} />
          <meshStandardMaterial
            color="#f0dfb8"
            roughness={0.65}
          />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// PITCH CREASES
// ==========================================

function PitchCreases({ z }) {
  const direction = Math.sign(z)

  return (
    <group>
      {/* Popping crease */}
      <mesh position={[0, 0.083, z]}>
        <boxGeometry args={[1.15, 0.012, 0.035]} />
        <meshBasicMaterial color="#fff8e8" />
      </mesh>

      {/* Return creases */}
      {[-0.575, 0.575].map((x) => (
        <mesh
          key={x}
          position={[
            x,
            0.083,
            z + direction * 0.20,
          ]}
        >
          <boxGeometry args={[0.035, 0.012, 0.40]} />
          <meshBasicMaterial color="#fff8e8" />
        </mesh>
      ))}
    </group>
  )
}

// ==========================================
// MAIN CRICKET FIELD
// ==========================================

function CricketField() {

  // Grass base
  const grassGeometry = useMemo(() => {
    const geometry = new THREE.CircleGeometry(7.2, 160)
    geometry.rotateX(-Math.PI / 2)
    return geometry
  }, [])

  // Concentric mowing bands
  const mowingBands = useMemo(() => {
    return Array.from({ length: 8 }, (_, index) => ({
      inner: index * 0.9,
      outer: (index + 1) * 0.9,
      color: index % 2 === 0 ? '#4c8040' : '#416f36',
    }))
  }, [])

  // Boundary rope geometry
  const boundaryGeometry = useMemo(() => {
    const points = []
    const segments = 160

    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * 7.2,
          0.075,
          Math.sin(angle) * 7.2
        )
      )
    }

    const curve = new THREE.CatmullRomCurve3(points)

    return new THREE.TubeGeometry(
      curve,
      160,
      0.055,
      8,
      false
    )
  }, [])

  return (
    <group>

      {/* ================================== */}
      {/* GROUND BASE */}
      {/* ================================== */}

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.08, 0]}
      >
        <circleGeometry args={[7.25, 160]} />
        <meshStandardMaterial
          color="#263b25"
          roughness={1}
        />
      </mesh>

      {/* ================================== */}
      {/* MAIN GRASS */}
      {/* ================================== */}

      <mesh
        geometry={grassGeometry}
        receiveShadow
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#477b3d"
          roughness={0.95}
        />
      </mesh>

      {/* ================================== */}
      {/* MOWING PATTERNS */}
      {/* ================================== */}

      {mowingBands.map((band, index) => (
        <mesh
          key={index}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.006 + index * 0.0005, 0]}
        >
          <ringGeometry
            args={[band.inner, band.outer, 160]}
          />

          <meshStandardMaterial
            color={band.color}
            roughness={1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* ================================== */}
      {/* BOUNDARY ROPE */}
      {/* ================================== */}

      <mesh
        geometry={boundaryGeometry}
        castShadow
      >
        <meshStandardMaterial
          color="#f3e8cf"
          roughness={0.65}
        />
      </mesh>

      {/* ================================== */}
      {/* INNER PLAYING CIRCLE */}
      {/* ================================== */}

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.018, 0]}
      >
        <ringGeometry args={[3.08, 3.12, 160]} />
        <meshBasicMaterial
          color="#e9dfc3"
          transparent
          opacity={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* ================================== */}
      {/* CENTRAL CRICKET PITCH */}
      {/* ================================== */}

      <mesh
        position={[0, 0.055, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.85, 0.035, 4.8]} />

        <meshStandardMaterial
          color="#b99b70"
          roughness={1}
        />
      </mesh>

      {/* Subtle pitch centre strip */}
      <mesh position={[0, 0.074, 0]}>
        <boxGeometry args={[0.65, 0.003, 4.65]} />

        <meshStandardMaterial
          color="#c5a77c"
          roughness={1}
        />
      </mesh>

      {/* ================================== */}
      {/* PITCH CREASE MARKINGS */}
      {/* ================================== */}

      <PitchCreases z={-1.8} />
      <PitchCreases z={1.8} />

      {/* ================================== */}
      {/* CENTRE PITCH MARKING */}
      {/* ================================== */}

      <mesh position={[0, 0.079, 0]}>
        <boxGeometry args={[0.035, 0.012, 0.25]} />

        <meshBasicMaterial color="#fff4dc" />
      </mesh>

      {/* ================================== */}
      {/* WICKETS */}
      {/* ================================== */}

      <CricketWicket z={-2.05} />
      <CricketWicket z={2.05} />

    </group>
  )
}

export default CricketField