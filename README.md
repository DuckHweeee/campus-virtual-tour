# EIU Virtual Campus Tour 🏫

A 3D interactive virtual campus tour built with Next.js and Three.js, featuring Block B8 as the first building.

## 🚀 Technologies Used

- **Next.js 14+** - React framework with App Router
- **React Three Fiber** - React renderer for Three.js  
- **@react-three/drei** - Helper components for R3F
- **Three.js** - 3D graphics library
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework

## 🎮 Features

- **3D Campus Environment** - Interactive 3D scene with ground and skybox
- **Orbit Controls** - Mouse/touch controls for camera rotation, zoom, and pan
- **Interactive Buildings** - Click on Block B8 to view building information
- **Hover Effects** - Visual feedback when hovering over buildings
- **Responsive Design** - Works on desktop and mobile devices
- **Smooth Animations** - Fluid camera movements and building interactions

## 🎯 Core Components

### Scene.tsx
- Sets up the Three.js canvas and rendering context
- Configures lighting (ambient + directional with shadows)
- Includes ground plane with grid
- Manages camera and orbit controls
- Provides environment mapping for realistic lighting

### BlockB8.tsx
- 3D building model with windows, doors, and roof
- Interactive hover and click states
- Information panel popup on click
- Smooth animations using useFrame hook

### Navigation.tsx
- User interface overlay with instructions
- Control hints for better user experience

## 🎮 Controls

- **Mouse Drag** - Rotate camera around the scene
- **Mouse Wheel** - Zoom in/out
- **Click Buildings** - View building information
- **Right Click + Drag** - Pan camera (desktop)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔧 Customization

### Adding New Buildings
1. Create a new component in `src/components/3d/`
2. Follow the structure of `BlockB8.tsx`
3. Import and add to the Scene component
4. Position using the `position` prop

### Modifying Block B8
- **Size**: Adjust `boxGeometry` args in the main building mesh
- **Colors**: Change `meshPhongMaterial` color props
- **Position**: Modify the position array `[x, y, z]`
- **Windows**: Update the Array.from loops for different window layouts

## 🔮 Future Enhancements

- [ ] Add more campus buildings (Block A, C, Library, etc.)
- [ ] Implement walking/FPS camera mode  
- [ ] Add building interior views
- [ ] Physics-based collision detection
- [ ] Day/night cycle and weather effects
- [ ] VR/AR support

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
