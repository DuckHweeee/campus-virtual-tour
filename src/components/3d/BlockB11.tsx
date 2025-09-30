'use client'

import { useRef, useState } from 'react'
import { useGLTF, Text, Html, useProgress } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Loading component for the GLTF model
function ModelLoader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="bg-black/50 text-white px-4 py-2 rounded">
        Loading Block B11... {Math.round(progress)}%
      </div>
    </Html>
  )
}

interface BlockB11Props {
  position?: [number, number, number]
  scale?: number | [number, number, number]
  rotation?: [number, number, number]
}

export default function BlockB11({ 
  position = [0, 0, 0], 
  scale = 1,
  rotation = [0, 0, 0]
}: BlockB11Props) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  // Try to load the GLTF model, with error handling
  let scene, error
  try {
    const gltf = useGLTF('/models/buildings/B11.glb')
    scene = gltf.scene
  } catch (err) {
    error = err
    console.warn('B11.glb model not found, using fallback')
  }

  // Clone the scene to avoid sharing between instances
  const clonedScene = scene ? scene.clone() : null

  // Set up shadow casting for all meshes in the model
  if (clonedScene) {
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true
        child.receiveShadow = true
        
        // Enhance materials if needed
        if (child.material instanceof THREE.MeshStandardMaterial) {
          child.material.envMapIntensity = 0.8
        }
      }
    })
  }

  // Animate on hover
  useFrame((state) => {
    if (groupRef.current && hovered) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.005
    }
  })

  // Fallback component if model doesn't exist
  if (!clonedScene || error) {
    return (
      <group 
        ref={groupRef}
        position={position}
        scale={scale}
        rotation={rotation}
      >
        {/* Fallback building geometry */}
        <mesh 
          position={[0, 3, 0]} 
          castShadow 
          receiveShadow
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={() => setClicked(!clicked)}
        >
          <boxGeometry args={[10, 6, 8]} />
          <meshStandardMaterial 
            color={hovered ? "#ff6b6b" : "#d0d0d0"}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Roof */}
        <mesh position={[0, 6.5, 0]} castShadow>
          <boxGeometry args={[10.2, 0.5, 8.2]} />
          <meshStandardMaterial color="#8b4513" />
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
          Block B11
        </Text>

        {/* Model missing notice */}
        <Html position={[0, 9.5, 0]} center>
          <div className="bg-yellow-500 text-black px-2 py-1 rounded text-xs">
            Place B11.glb in /public/models/buildings/
          </div>
        </Html>
      </group>
    )
  }

  return (
    <group 
      ref={groupRef}
      position={position}
      scale={scale}
      rotation={rotation}
    >
      {/* The GLTF Model */}
      <primitive 
        object={clonedScene}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
      />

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
        Block B11
      </Text>

      {/* Information panel when clicked */}
      {clicked && (
        <group position={[0, 10, 0]}>
          <mesh>
            <planeGeometry args={[8, 4]} />
            <meshBasicMaterial color="white" transparent opacity={0.9} />
          </mesh>
          <Text
            position={[0, 1, 0.01]}
            fontSize={0.4}
            color="black"
            anchorX="center"
            anchorY="middle"
          >
            Block B11 - Engineering Building
          </Text>
          <Text
            position={[0, -1, 0.01]}
            fontSize={0.2}
            color="gray"
            anchorX="center"
            anchorY="middle"
          >
            Click to close
          </Text>
        </group>
      )}
    </group>
  )
}

// Preload the model for better performance (optional)
try {
  useGLTF.preload('/models/buildings/B11.glb')
} catch (err) {
  console.warn('B11.glb preload failed - model may not exist yet')
}