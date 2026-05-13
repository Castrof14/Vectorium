'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import { useStore } from '@/utils/store'

const SIZE = 14
const DIV = 28

export default function MathGrid() {
  const { scaleX, scaleY } = useStore((s) => s.transform)

  const grid = useMemo(() => {
    const g = new THREE.Group()
    const mat = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.06 })
    const half = SIZE / 2
    const step = SIZE / DIV

    for (let i = 0; i <= DIV; i++) {
      const p = -half + i * step
      const lx = new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: DIV + 1 }, (_, j) => new THREE.Vector3(-half + j * step * scaleX, p * scaleY, 0)),
      )
      g.add(new THREE.Line(lx, mat))
      const ly = new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: DIV + 1 }, (_, j) => new THREE.Vector3(p * scaleX, (-half + j * step) * scaleY, 0)),
      )
      g.add(new THREE.Line(ly, mat))
    }

    const ax = new THREE.LineBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.15 })
    const a1 = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-half * scaleX, 0, 0), new THREE.Vector3(half * scaleX, 0, 0),
    ])
    g.add(new THREE.Line(a1, ax))
    const a2 = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -half * scaleY, 0), new THREE.Vector3(0, half * scaleY, 0),
    ])
    g.add(new THREE.Line(a2, ax))

    return g
  }, [scaleX, scaleY])

  return <primitive object={grid} />
}
