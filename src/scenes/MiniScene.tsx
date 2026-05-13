'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Text } from '@react-three/drei'
import * as THREE from 'three'
import { Suspense } from 'react'
import { type ShapeType, type TransformState } from '@/utils/store'
import { getShapeLabel, getShapeEquation, getShapeColor } from '@/utils/math'
import CircleShape from '@/components/three/CircleShape'
import EllipseShape from '@/components/three/EllipseShape'
import HyperboleShape from '@/components/three/HyperboleShape'
import ConeShape from '@/components/three/ConeShape'
import MathGrid from '@/components/three/MathGrid'
import MathParticles from '@/components/three/MathParticles'

export default function MiniScene({
  shape,
  transform,
}: {
  shape: ShapeType
  transform: TransformState
}) {
  const color = getShapeColor(shape)
  const shapeProps = {
    scaleX: transform.scaleX,
    scaleY: transform.scaleY,
    height: transform.height,
    rotation: transform.rotation,
  }

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [4, 2, 5], fov: 45 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.0 }}
        shadows
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={['#050508']} />
          <fog attach="fog" args={['#050508', 15, 30]} />

          <ambientLight intensity={0.25} />
          <directionalLight position={[6, 10, 4]} intensity={2} color="#4fc3f7" />
          <directionalLight position={[-4, 2, -6]} intensity={0.6} color="#ff8a65" />

          <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={15} blur={3} far={5} color="#000" />

          <MathParticles />
          <MathGrid />

          {shape === 'circle' && <CircleShape key="circle" {...shapeProps} />}
          {shape === 'ellipse' && <EllipseShape key="ellipse" {...shapeProps} />}
          {shape === 'hyperbole' && <HyperboleShape key="hyperbole" {...shapeProps} />}
          {shape === 'cone' && <ConeShape key="cone" {...shapeProps} />}

          <mesh position={[0, 2.8, 0]}>
            <Text fontSize={0.25} color={color} anchorX="center" anchorY="middle" fontWeight={700}>
              {getShapeLabel(shape)}
            </Text>
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <Text fontSize={0.13} color="rgba(255,255,255,0.4)" anchorX="center" anchorY="middle">
              {getShapeEquation(shape)}
            </Text>
          </mesh>

          <OrbitControls enableDamping dampingFactor={0.08} minDistance={2} maxDistance={12} enablePan />
        </Suspense>
      </Canvas>
    </div>
  )
}
