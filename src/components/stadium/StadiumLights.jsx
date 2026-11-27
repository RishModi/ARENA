function FloodlightTower({ position, rotation }) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
    >
      {/* Concrete foundation */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.38, 0.48, 0.4, 16]} />

        <meshStandardMaterial
          color="#77736e"
          roughness={0.85}
        />
      </mesh>

      {/* Main steel tower */}
      <mesh position={[0, 3.45, 0]}>
        <cylinderGeometry args={[0.09, 0.17, 6.5, 12]} />

        <meshStandardMaterial
          color="#777b82"
          metalness={0.85}
          roughness={0.3}
        />
      </mesh>

      {/* Structural crossbar */}
      <mesh position={[0, 6.65, 0.15]}>
        <boxGeometry args={[1.9, 0.15, 0.18]} />

        <meshStandardMaterial
          color="#a6a19b"
          metalness={0.75}
          roughness={0.35}
        />
      </mesh>

      {/* Floodlight housing */}
      <mesh position={[0, 7.12, 0.22]}>
        <boxGeometry args={[1.85, 0.95, 0.22]} />

        <meshStandardMaterial
          color="#343942"
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Individual LED lights */}
      {Array.from({ length: 12 }, (_, index) => (
        <mesh
          key={index}
          position={[
            (index % 4) * 0.38 - 0.57,
            7.37 - Math.floor(index / 4) * 0.25,
            0.345,
          ]}
        >
          <boxGeometry args={[0.22, 0.15, 0.035]} />

          <meshStandardMaterial
            color="#fff5d9"
            emissive="#ffe5ad"
            emissiveIntensity={2.5}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Stadium illumination */}
      <pointLight
        position={[0, 6.9, 0.8]}
        intensity={22}
        distance={24}
        color="#ffe7bd"
      />
    </group>
  )
}

function StadiumLights() {
  const towers = [
    // North
    {
      position: [0, 0, -16.7],
      rotation: 0,
    },

    // East
    {
      position: [17.4, 0, 0],
      rotation: -Math.PI / 2,
    },

    // South
    {
      position: [0, 0, 16.7],
      rotation: Math.PI,
    },

    // West
    {
      position: [-17.4, 0, 0],
      rotation: Math.PI / 2,
    },
  ]

  return (
    <group>
      {towers.map((tower, index) => (
        <FloodlightTower
          key={index}
          position={tower.position}
          rotation={tower.rotation}
        />
      ))}
    </group>
  )
}

export default StadiumLights