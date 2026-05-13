'use client'

import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

const STAR_COUNT = 2500
const NEBULA_COUNT = 12

export default function Stars() {
  const ref = useRef<THREE.Points>(null!)

  const data = useMemo(() => {
    const pos = new Float32Array(STAR_COUNT * 3)
    const colors = new Float32Array(STAR_COUNT * 3)
    for (let i = 0; i < STAR_COUNT; i++) {
      const r = 25 + Math.random() * 50
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      const c = 0.4 + Math.random() * 0.6
      colors[i * 3] = c
      colors[i * 3 + 1] = c
      colors[i * 3 + 2] = c + Math.random() * 0.15
    }
    return { pos, colors }
  }, [])

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.004
    ref.current.rotation.x += delta * 0.0015
  })

  return (
    <>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute args={[data.pos, 3]} attach="attributes-position" />
          <bufferAttribute args={[data.colors, 3]} attach="attributes-color" />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
      {Array.from({ length: NEBULA_COUNT }).map((_, i) => {
        const p = new THREE.Vector3(
          (Math.random() - 0.5) * 70,
          (Math.random() - 0.5) * 50,
          (Math.random() - 0.5) * 70 - 15,
        )
        return (
          <sprite key={i} position={p} scale={8 + Math.random() * 20}>
            <spriteMaterial
              map={nebulaTex()}
              blending={THREE.AdditiveBlending}
              transparent
              opacity={0.02 + Math.random() * 0.04}
              depthWrite={false}
            />
          </sprite>
        )
      })}
    </>
  )
}

let _tex: THREE.CanvasTexture | null = null
function nebulaTex() {
  if (_tex) return _tex
  const c = document.createElement('canvas')
  c.width = 128; c.height = 128
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'hsla(200, 80%, 50%, 0.25)')
  g.addColorStop(0.4, 'hsla(260, 70%, 40%, 0.1)')
  g.addColorStop(0.7, 'hsla(30, 60%, 30%, 0.04)')
  g.addColorStop(1, 'transparent')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  _tex = new THREE.CanvasTexture(c)
  return _tex
}
