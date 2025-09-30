'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface BlockB8Props {
  position?: [number, number, number]
}

export default function BlockB8({ position = [0, 0, 0] }: BlockB8Props) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  // Animate the building slightly when hovered
  useFrame((state) => {
    if (meshRef.current && hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.01
    }
  })

  return (
    <group position={position}>
      {/* Main building structure */}
      <mesh
        ref={meshRef}
        position={[0, 3, 0]}
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
      >
        {/* Building geometry - a simple rectangular building */}
        <boxGeometry args={[8, 6, 12]} />
        <meshPhongMaterial 
          color={hovered ? "#ff6b6b" : "#e8e8e8"}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Building roof */}
      <mesh position={[0, 6.5, 0]} castShadow>
        <boxGeometry args={[8.2, 0.5, 12.2]} />
        <meshPhongMaterial color="#8b4513" />
      </mesh>

      {/* Windows - front face */}
      {Array.from({ length: 3 }, (_, i) =>
        Array.from({ length: 4 }, (_, j) => (
          <mesh
            key={`window-front-${i}-${j}`}
            position={[-2.5 + j * 1.5, 1.5 + i * 1.5, 6.01]}
            castShadow
          >
            <boxGeometry args={[0.8, 1.2, 0.1]} />
            <meshPhongMaterial color="#4a90e2" transparent opacity={0.7} />
          </mesh>
        ))
      )}

      {/* Windows - back face */}
      {Array.from({ length: 3 }, (_, i) =>
        Array.from({ length: 4 }, (_, j) => (
          <mesh
            key={`window-back-${i}-${j}`}
            position={[-2.5 + j * 1.5, 1.5 + i * 1.5, -6.01]}
            castShadow
          >
            <boxGeometry args={[0.8, 1.2, 0.1]} />
            <meshPhongMaterial color="#4a90e2" transparent opacity={0.7} />
          </mesh>
        ))
      )}

      {/* Entrance door */}
      <mesh position={[0, 1, 6.01]} castShadow>
        <boxGeometry args={[2, 2.5, 0.1]} />
        <meshPhongMaterial color="#8b4513" />
      </mesh>

      {/* Building label */}
      <Text
        position={[0, 8, 0]}
        fontSize={1}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.1}
        outlineColor="black"
      >
        Block B8
      </Text>

      {/* Information panel when clicked */}
      {clicked && (
        <group position={[0, 9, 0]}>
          <mesh>
            <planeGeometry args={[6, 3]} />
            <meshBasicMaterial color="white" transparent opacity={0.9} />
          </mesh>
          <Text
            position={[0, 0.5, 0.01]}
            fontSize={0.3}
            color="black"
            anchorX="center"
            anchorY="middle"
          >
            Block B8 - Academic Building
          </Text>
          <Text
            position={[0, 0, 0.01]}
            fontSize={0.2}
            color="black"
            anchorX="center"
            anchorY="middle"
          >
            • Computer Science Dept.
          </Text>
          <Text
            position={[0, -0.3, 0.01]}
            fontSize={0.2}
            color="black"
            anchorX="center"
            anchorY="middle"
          >
            • Engineering Labs
          </Text>
          <Text
            position={[0, -0.6, 0.01]}
            fontSize={0.2}
            color="black"
            anchorX="center"
            anchorY="middle"
          >
            • Click to close
          </Text>
        </group>
      )}
    </group>
  )
}