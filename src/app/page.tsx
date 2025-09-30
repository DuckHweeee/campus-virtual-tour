import Scene from '@/components/3d/Scene'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <main className="w-full h-screen overflow-hidden relative">
      <Navigation />
      <Scene />
    </main>
  )
}
