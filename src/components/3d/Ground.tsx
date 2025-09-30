'use client'

import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

interface GroundProps {
  position?: [number, number, number]
  scale?: number | [number, number, number]
  rotation?: [number, number, number]
}

export default function Ground({
  position = [0, 0, 0],
  scale = 1,
  rotation = [0, 0, 0]
}: GroundProps) {
  const groupRef = useRef<THREE.Group>(null)

  // Try to load the GLTF ground model
  let scene, error
  try {
    const gltf = useGLTF('/models/environment/EIU Ground.glb')
    scene = gltf.scene
  } catch (err) {
    error = err
    console.warn('EIU Ground.glb model not found, using fallback')
  }

  // Clone the scene to avoid sharing between instances
  const clonedScene = scene ? scene.clone() : null

  // Configure the ground model
  if (clonedScene) {
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        // Ground should receive shadows but not cast them
        child.castShadow = false
        child.receiveShadow = true

        // Enhance materials for better ground appearance
        if (child.material instanceof THREE.MeshStandardMaterial) {
          child.material.envMapIntensity = 0.3 // Less reflective than buildings
        }
      }
    })
  }

  // Fallback ground if model doesn't exist
  if (!clonedScene || error) {
    return (
      <group
        ref={groupRef}
        position={position}
        scale={scale}
        rotation={rotation}
      >
        {/* Fallback ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshLambertMaterial color="#4a5d4a" />
        </mesh>

        {/* Visual indicator that GLB ground is missing */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[5, 0.1, 5]} />
          <meshBasicMaterial color="#ffff00" transparent opacity={0.5} />
        </mesh>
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
      {/* The GLTF Ground Model */}
      <primitive object={clonedScene} />
    </group>
  )
}

// Preload the ground model for better performance
try {
  useGLTF.preload('/models/environment/EIU Ground.glb')
} catch (err) {
  console.warn('EIU Ground.glb preload failed - model may not exist yet')
}