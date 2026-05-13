'use client'

import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

const SYMBOLS = ['x', 'y', 'z', '\u222B', '\u2202', '\u03C0']

export default function MathParticles() {
  const groupRef = useRef<THREE.Group>(null!)

  const particles = useMemo(() => {
    const list: {
      sprite: THREE.Sprite
      pos: THREE.Vector3
      speed: number
      start: number
      driftX: number
      driftY: number
    }[] = []

    for (let i = 0; i < 25; i++) {
      const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
      const canvas = document.createElement('canvas')
      canvas.width = 64
      canvas.height = 64
      const ctx = canvas.getContext('2d')!

      ctx.clearRect(0, 0, 64, 64)
      ctx.font = 'bold 38px "Inter", sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = 'rgba(255,255,255,0.10)'
      ctx.fillText(symbol, 32, 34)
      ctx.fillStyle = 'rgba(0, 212, 255, 0.05)'
      ctx.fillText(symbol, 30, 32)

      const tex = new THREE.CanvasTexture(canvas)
      tex.needsUpdate = true

      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.5 + Math.random() * 0.2,
      })

      const pos = new THREE.Vector3(
        (Math.random() - 0.5) * 24,
        (Math.random() - 0.5) * 16,
        -8 - Math.random() * 20,
      )

      const sprite = new THREE.Sprite(mat)
      sprite.position.copy(pos)
      const s = 0.4 + Math.random() * 0.6
      sprite.scale.set(s, s, 1)

      list.push({
        sprite,
        pos,
        speed: 0.08 + Math.random() * 0.12,
        start: Math.random() * 100,
        driftX: (Math.random() - 0.5) * 0.004,
        driftY: (Math.random() - 0.5) * 0.004,
      })
    }
    return list
  }, [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    particles.forEach((p) => {
      const ox = Math.sin(t * p.speed + p.start) * p.driftX * 30
      const oy = Math.cos(t * p.speed * 0.7 + p.start) * p.driftY * 30
      p.sprite.position.set(p.pos.x + ox, p.pos.y + oy, p.pos.z)
    })
  })

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <primitive key={i} object={p.sprite} />
      ))}
    </group>
  )
}
