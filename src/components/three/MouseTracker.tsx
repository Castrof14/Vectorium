'use client'

import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { useStore } from '@/utils/store'

export default function MouseTracker() {
  const { gl, camera } = useThree()
  const setMouseCoords = useStore((s) => s.setMouseCoords)

  const planeRef = useRef(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0))
  const raycasterRef = useRef(new THREE.Raycaster())
  const pointRef = useRef(new THREE.Vector3())
  const lastUpdateRef = useRef(0)
  const coordsRef = useRef({ x: 0, y: 0, z: 0 })

  useEffect(() => {
    const el = gl.domElement
    if (!el) return

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1

      raycasterRef.current.setFromCamera(new THREE.Vector2(x, y), camera)

      const pt = new THREE.Vector3()
      const hit = raycasterRef.current.ray.intersectPlane(planeRef.current, pt)

      if (hit) {
        pointRef.current.copy(pt)

        const now = performance.now()
        if (now - lastUpdateRef.current > 40) {
          lastUpdateRef.current = now
          coordsRef.current = {
            x: Math.round(pt.x * 100) / 100,
            y: Math.round(pt.y * 100) / 100,
            z: Math.round(pt.z * 100) / 100,
          }
        }
      }
    }

    const tick = () => {
      if (coordsRef.current.x !== 0 || coordsRef.current.y !== 0) {
        setMouseCoords(coordsRef.current)
      }
      raf = requestAnimationFrame(tick)
    }
    let raf = requestAnimationFrame(tick)

    el.addEventListener('pointermove', handleMove)
    return () => {
      el.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [gl, camera, setMouseCoords])

  return null
}
