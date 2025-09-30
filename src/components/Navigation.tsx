'use client'

export default function Navigation() {
  return (
    <div className="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white">
      <h1 className="text-xl font-bold mb-2">EIU Virtual Campus Tour</h1>
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded flex items-center justify-center text-xs">🖱</div>
          <span>Click and drag to rotate camera</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded flex items-center justify-center text-xs">⚬</div>
          <span>Scroll to zoom in/out</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded flex items-center justify-center text-xs">👆</div>
          <span>Click on buildings for info</span>
        </div>
      </div>
    </div>
  )
}