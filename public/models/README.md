# 3D Models Directory

Place your GLTF/GLB model files in this directory.

## Recommended Structure:
```
models/
├── buildings/
│   ├── block-b8.glb
│   ├── library.glb
│   ├── admin-building.glb
│   └── cafeteria.glb
├── environment/
│   ├── trees.glb
│   ├── benches.glb
│   └── streetlights.glb
└── vehicles/
    ├── bus.glb
    └── cars.glb
```

## Model Requirements:
- **Format**: .glb (preferred) or .gltf
- **File Size**: Keep under 10MB for web performance
- **Textures**: Embedded in GLB or referenced in GLTF
- **Units**: Use meters as the base unit
- **Origin**: Place models at (0,0,0) origin

## Where to Get Models:
1. **Free Sources**:
   - Sketchfab (with CC license)
   - Poly Haven
   - Google Poly (archived but still accessible)
   - Blender models

2. **Paid Sources**:
   - TurboSquid
   - CGTrader
   - Sketchfab Store

3. **Create Your Own**:
   - Blender (free)
   - SketchUp
   - 3ds Max
   - Maya

## Optimization Tips:
- Use Draco compression for smaller file sizes
- Optimize textures (power-of-2 sizes)
- Reduce polygon count for distant objects
- Use LOD (Level of Detail) for better performance