'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, Grid } from '@react-three/drei'
import BlockB11 from './BlockB11';
import Ground from './Ground';

// Loading fallback component
function Loader() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-white text-xl">Loading Virtual Campus...</div>
    </div>
  )
}

// Scene lighting setup
function Lighting() {
  return (
    <>
      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.4} />
      
      {/* Directional light (sun) */}
      <directionalLight
        position={[50, 50, 25]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={100}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
    </>
  )
}

export default function Scene() {
  return (
    <div className="w-full h-screen bg-gradient-to-b from-blue-400 to-blue-600">
      <Canvas
        shadows
        camera={{
          position: [20, 15, 20],
          fov: 60,
          near: 0.1,
          far: 1000
        }}
        gl={{ 
          antialias: true
        }}
      >
        <Suspense fallback={null}>
          {/* Scene lighting */}
          <Lighting />
          
          {/* Environment and atmosphere */}
          <Environment preset="sunset" />
          
          {/* GLTF Ground/Campus base */}
          <Ground position={[0, 0, 0]} scale={1} />
          
          {/* Optional: Keep grid for reference (comment out if not needed) */}
          <Grid 
            args={[100, 100]} 
            position={[0, 0.1, 0]}
            cellColor="#6b8e6b"
            sectionColor="#5a7a5a"
            fadeDistance={50}
            fadeStrength={1}
          />
          
          {/* Campus buildings */}
          <BlockB11 position={[20, 0, 0]} scale={1} />
          
          {/* Camera controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={100}
            minPolarAngle={0}
            maxPolarAngle={Math.PI / 2.2}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}