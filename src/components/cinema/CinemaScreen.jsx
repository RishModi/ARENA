import { RoundedBox, Text } from '@react-three/drei'

export default function CinemaScreen({
  movieTitle = 'NOW SHOWING',
}) {
  return (
    <group position={[0, 8, -13]}>

      {/* Main screen outer frame */}
      <RoundedBox
        args={[19, 10, 0.65]}
        radius={0.3}
        smoothness={8}
        castShadow
      >
        <meshStandardMaterial
          color="#171719"
          roughness={0.3}
          metalness={0.55}
        />
      </RoundedBox>

      {/* Screen surface */}
      <mesh position={[0, 0, 0.34]}>
        <planeGeometry args={[18.2, 9.2]} />
        <meshBasicMaterial color="#E8E3D9" />
      </mesh>

      {/* Screen border */}
      <mesh position={[0, 0, 0.37]}>
        <planeGeometry args={[18.35, 9.35]} />
        <meshBasicMaterial
          color="#D9B779"
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Screen title */}
      <Text
        position={[0, 0, 0.4]}
        fontSize={0.65}
        maxWidth={15}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#29272A"
      >
        {movieTitle}
      </Text>

      {/* Bottom screen frame */}
      <RoundedBox
        args={[19.5, 0.22, 0.85]}
        radius={0.08}
        smoothness={5}
        position={[0, -5.15, 0]}
      >
        <meshStandardMaterial
          color="#D9B779"
          metalness={0.75}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Left ambient screen light */}
      <pointLight
        position={[-8, 0, 1]}
        color="#E9CC91"
        intensity={1.5}
        distance={12}
      />

      {/* Right ambient screen light */}
      <pointLight
        position={[8, 0, 1]}
        color="#E9CC91"
        intensity={1.5}
        distance={12}
      />

    </group>
  )
}