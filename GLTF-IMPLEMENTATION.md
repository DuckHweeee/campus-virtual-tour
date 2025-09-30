# GLTF/GLB Implementation Guide

## 📋 Overview
This guide shows how to implement 3D models in GLTF/GLB format in your virtual campus tour.

## 🎯 Key Components Created

### 1. `GLTFModel.tsx` - Universal GLTF Loader
- Loads any GLTF/GLB model
- Handles shadows, materials, and interactions
- Configurable position, scale, rotation
- Interactive hover and click effects
- Information panels

### 2. `BlockB8GLTF.tsx` - Specific Building Component
- Wraps GLTFModel for Block B8
- Includes fallback placeholder if model missing
- Loading progress indicator
- Specific building information

## 🚀 How to Use GLTF Models

### Method 1: Direct GLTFModel Component
```jsx
<GLTFModel
  modelPath="/models/buildings/block-b8.glb"
  position={[0, 0, 0]}
  scale={1}
  rotation={[0, 0, 0]}
  name="Block B8"
  description={["Computer Science", "Labs", "Classrooms"]}
  interactive={true}
/>
```

### Method 2: Wrapped Component (Recommended)
```jsx
<BlockB8GLTF position={[15, 0, 0]} useGLTF={true} />
```

## 📁 File Structure
```
public/
└── models/
    ├── buildings/
    │   ├── block-b8.glb
    │   ├── library.glb
    │   └── admin-building.glb
    ├── environment/
    │   ├── trees.glb
    │   └── benches.glb
    └── README.md

src/components/3d/
├── GLTFModel.tsx          # Universal GLTF loader
├── BlockB8GLTF.tsx        # Block B8 with GLTF support
├── BlockB8.tsx            # Original procedural version
└── Scene.tsx              # Main scene with both versions
```

## 🎨 Model Requirements

### Technical Specs
- **Format**: .glb (preferred) or .gltf + bin + textures
- **Size**: < 10MB for web performance
- **Units**: Meters (1 unit = 1 meter)
- **Origin**: Model centered at (0,0,0)
- **Up Axis**: Y-up (standard for Three.js)

### Optimization
- **Geometry**: Reasonable polygon count (< 50k tris for buildings)
- **Textures**: Power-of-2 sizes (512x512, 1024x1024, etc.)
- **Materials**: Use PBR materials (metallic/roughness workflow)
- **Compression**: Use Draco compression for smaller files

## 🔧 Getting GLTF Models

### Free Sources
1. **Sketchfab** - Filter by "Downloadable" and check licenses
2. **Poly Haven** - High-quality PBR models
3. **Blender Models** - Many free architectural models

### Paid Sources
1. **TurboSquid** - Professional models
2. **CGTrader** - Wide selection
3. **Sketchfab Store** - Curated models

### Create Your Own
1. **Blender** (Free)
   - Model your building
   - UV unwrap and texture
   - Export as GLB with Draco compression

2. **SketchUp** 
   - Create architectural models
   - Use plugins to export GLTF

## 📦 Model Conversion

### From Other Formats
```bash
# Install gltf-pipeline for optimization
npm install -g gltf-pipeline

# Convert and optimize
gltf-pipeline -i model.gltf -o model.glb -d
```

### Blender Export Settings
- Format: glTF Binary (.glb)
- Include: Selected Objects
- Transform: +Y Up
- Geometry: Apply Modifiers, UVs, Normals, Colors
- Materials: Export
- Compression: Draco (optional)

## 🎮 Interactive Features

### Hover Effects
- Subtle rotation animation
- Material highlighting
- Cursor changes

### Click Interactions
- Information panels
- Building details
- Navigation to interior views

### Custom Animations
```jsx
// Access animations from the GLTF
const { animations } = useGLTF(modelPath)
const { actions } = useAnimations(animations, groupRef)

// Play animation
useEffect(() => {
  if (actions.idle) {
    actions.idle.play()
  }
}, [actions])
```

## 🚀 Performance Optimization

### Loading Strategy
```jsx
// Preload models for instant display
useGLTF.preload('/models/buildings/block-b8.glb')
useGLTF.preload('/models/buildings/library.glb')
```

### Level of Detail (LOD)
```jsx
// Use different models based on distance
const distance = camera.position.distanceTo(modelPosition)
const modelPath = distance > 100 
  ? '/models/buildings/block-b8-low.glb'
  : '/models/buildings/block-b8-high.glb'
```

### Instancing for Repeated Objects
```jsx
// For multiple identical buildings
<Instances>
  <instancedMesh args={[geometry, material, count]} />
  {positions.map((pos, i) => (
    <Instance key={i} position={pos} />
  ))}
</Instances>
```

## 🎯 Best Practices

### 1. Progressive Loading
- Load low-poly versions first
- Stream high-detail models as needed
- Show loading progress

### 2. Memory Management
- Dispose of unused models
- Use object pooling for repeated elements
- Monitor memory usage

### 3. User Experience
- Provide fallbacks for missing models
- Show loading states
- Handle errors gracefully

### 4. File Organization
```
models/
├── buildings/
│   ├── high-detail/     # Detailed models for close viewing
│   ├── medium-detail/   # General purpose models  
│   └── low-detail/      # Distance/overview models
├── environment/
└── compressed/          # Draco compressed versions
```

## 🔍 Testing Your Models

### Model Validation
1. **Online Viewers**
   - https://gltf-viewer.donmccurdy.com/
   - https://sandbox.babylonjs.com/

2. **Three.js Editor**
   - https://threejs.org/editor/

3. **Blender GLTF Validator**
   - Built into Blender's GLTF exporter

### Performance Testing
- Monitor FPS with many models
- Test on various devices
- Check memory usage
- Measure loading times

## 🎨 Example Campus Buildings

### Block B8 (Academic)
```jsx
<GLTFModel
  modelPath="/models/buildings/block-b8.glb"
  position={[0, 0, 0]}
  name="Block B8"
  description={[
    "Computer Science Department",
    "Engineering Labs",
    "Lecture Halls - 200 capacity",
    "Student Study Areas"
  ]}
/>
```

### Library
```jsx
<GLTFModel
  modelPath="/models/buildings/library.glb"
  position={[30, 0, 0]}
  scale={1.2}
  name="University Library"
  description={[
    "3 floors of study spaces",
    "Digital Resources Center",
    "Archives & Special Collections",
    "Group Study Rooms"
  ]}
/>
```

This implementation gives you a complete system for adding realistic 3D models to your virtual campus tour! 🏫