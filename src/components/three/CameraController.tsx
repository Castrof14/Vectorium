'use client'

import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useThree, useFrame } from '@react-three/fiber'
import { useStore } from '@/utils/store'

const FAR = new THREE.Vector3(0, 0, 20)
const NEAR = new THREE.Vector3(5, 3, 6)

export default function CameraController() {
  const { camera } = useThree()
  const showIntro = useStore((s) => s.showIntro)
  const progressRef = useRef(showIntro ? 0 : 1)
  const targetRef = useRef(showIntro ? FAR.clone() : NEAR.clone())

  useEffect(() => {
    if (!showIntro) {
      targetRef.current.copy(NEAR)
      camera.position.copy(FAR)
      progressRef.current = 0
    } else {
      targetRef.current.copy(FAR)
      progressRef.current = 1
      camera.position.copy(FAR)
    }
  }, [showIntro, camera])

  useFrame((_, delta) => {
    if (!showIntro && progressRef.current < 1) {
      progressRef.current = Math.min(progressRef.current + delta * 0.5, 1)
      const t = 1 - Math.pow(1 - progressRef.current, 3)
      camera.position.lerpVectors(FAR, NEAR, t)
      camera.lookAt(0, 0, 0)
    }
  })

  return null
}
