import { Suspense, lazy } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Toaster } from './components/Toaster'

// Both 3D canvases are code-split so three.js never blocks first paint.
const Background3D = lazy(() =>
  import('./components/Background3D').then((module) => ({ default: module.Background3D })),
)

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Global particle background + nebulae */}
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>

      <div className="relative z-10">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cyan focus:px-5 focus:py-2.5 focus:font-semibold focus:text-void"
        >
          Skip to content
        </a>

        <Navbar />

        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Research />
          <Contact />
        </main>

        <Footer />
      </div>

      <Toaster />
    </div>
  )
}
