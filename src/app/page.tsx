'use client'

import dynamic from 'next/dynamic'
import { useStore } from '@/utils/store'
import ShapeSelector from '@/components/ui/ShapeSelector'
import TransformControls from '@/components/ui/TransformControls'
import InfoPanel from '@/components/ui/InfoPanel'
import JacobianPanel from '@/components/ui/JacobianPanel'
import VectorToggle from '@/components/ui/VectorToggle'
import MouseCoordsPanel from '@/components/ui/MouseCoordsPanel'
import ProfessorPanel from '@/components/ui/ProfessorPanel'
import ComparisonToggle from '@/components/ui/ComparisonToggle'
import ComparisonView from '@/components/ui/ComparisonView'
import IntroAnimation from '@/components/ui/IntroAnimation'
import { useResponsive } from '@/hooks/useResponsive'

const MainScene = dynamic(() => import('@/scenes/MainScene'), { ssr: false })

export default function Home() {
  const showIntro = useStore((s) => s.showIntro)
  const comparisonMode = useStore((s) => s.comparisonMode)
  const { isMobile } = useResponsive()

  return (
    <>
      {showIntro && <IntroAnimation />}

      <main className="relative w-screen h-screen overflow-hidden">
        {!comparisonMode && <MainScene />}
        <ComparisonView />

        {!comparisonMode && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="pointer-events-auto absolute top-3 sm:top-6 left-1/2 -translate-x-1/2 z-20">
              <ShapeSelector />
            </div>

            <div className="pointer-events-auto absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-20">
              <TransformControls />
            </div>

            <div className="pointer-events-auto absolute top-24 right-6 z-20 hidden md:block">
              <InfoPanel />
            </div>

            <div className="pointer-events-auto absolute bottom-20 md:bottom-28 right-6 z-20 hidden md:block">
              <JacobianPanel />
            </div>

            <div className="pointer-events-auto absolute top-24 right-[23rem] z-20 hidden md:block">
              <VectorToggle />
            </div>

            <div className="pointer-events-auto absolute bottom-20 md:bottom-28 right-[17rem] z-20 hidden md:block">
              <ComparisonToggle />
            </div>
          </div>
        )}

        <ProfessorPanel />
        <MouseCoordsPanel />

        {!isMobile && !comparisonMode && (
          <div className="fixed bottom-6 left-6 z-30">
            <div className="text-[10px] text-white/20 font-mono">
              Arraste para girar · Scroll para zoom
            </div>
          </div>
        )}
      </main>
    </>
  )
}
