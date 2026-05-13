'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import * as THREE from 'three'
import { Suspense } from 'react'
import { useStore } from '@/utils/store'
import Stars from '@/components/three/Stars'
import MathParticles from '@/components/three/MathParticles'
import CircleShape from '@/components/three/CircleShape'
import EllipseShape from '@/components/three/EllipseShape'
import HyperboleShape from '@/components/three/HyperboleShape'
import ConeShape from '@/components/three/ConeShape'
import MathGrid from '@/components/three/MathGrid'
import Axes from '@/components/three/Axes'
import Vectors from '@/components/three/Vectors'
import MouseTracker from '@/components/three/MouseTracker'
import MouseGlow from '@/components/three/MouseGlow'
import CameraController from '@/components/three/CameraController'

export default function MainScene() {
  const shape = useStore((s) => s.shape)
  const showIntro = useStore((s) => s.showIntro)

  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 50 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.0 }}
        shadows
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={['#050508']} />
          <fog attach="fog" args={['#050508', 25, 50]} />

          <ambientLight intensity={0.25} />
          <directionalLight position={[6, 10, 4]} intensity={2} color="#4fc3f7" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
          <directionalLight position={[-4, 2, -6]} intensity={0.8} color="#ff8a65" />
          <directionalLight position={[0, -5, 3]} intensity={0.3} color="#7c4dff" />
          <pointLight position={[0, 3, 0]} intensity={0.6} color="#00d4ff" distance={10} />

          <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={20} blur={3} far={6} color="#000" />

          <Stars />
          <MathParticles />

          {shape === 'circle' && <CircleShape key="circle" />}
          {shape === 'ellipse' && <EllipseShape key="ellipse" />}
          {shape === 'hyperbole' && <HyperboleShape key="hyperbole" />}
          {shape === 'cone' && <ConeShape key="cone" />}

          {!showIntro && (
            <>
              <MathGrid />
              <Axes />
              <Vectors />
              <MouseTracker />
              <MouseGlow />
            </>
          )}

          <CameraController />

          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            minDistance={2.5}
            maxDistance={18}
            enablePan
            enabled={!showIntro}
          />

          <EffectComposer>
            <Bloom intensity={0.5} luminanceThreshold={0.15} luminanceSmoothing={0.85} mipmapBlur />
            <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} radialModulation modulationOffset={0} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
