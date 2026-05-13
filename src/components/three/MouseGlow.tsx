'use client'

import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useStore } from '@/utils/store'

export default function MouseGlow() {
  const mouseCoords = useStore((s) => s.mouseCoords)
  const meshRef = useRef<THREE.Mesh>(null!)
  const targetPos = useRef(new THREE.Vector3())

  const glowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#00d4ff',
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  )

  useFrame(() => {
    targetPos.current.set(mouseCoords.x, mouseCoords.y, mouseCoords.z)

    if (meshRef.current) {
      meshRef.current.position.lerp(targetPos.current, 0.08)

      const dist = meshRef.current.position.distanceTo(targetPos.current)
      const visible = dist < 2 && (Math.abs(mouseCoords.x) > 0.01 || Math.abs(mouseCoords.y) > 0.01)
      meshRef.current.visible = visible

      if (visible) {
        const pulse = 0.3 + Math.sin(performance.now() * 0.005) * 0.15
        glowMat.opacity = pulse
      }
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[0.04, 12, 12]} />
      <primitive object={glowMat} />
    </mesh>
  )
}
