'use client'

import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useStore } from '@/utils/store'
import { getShapeColor } from '@/utils/math'

interface Props {
  scaleX?: number
  scaleY?: number
  rotation?: number
}

export default function HyperboleShape(props: Props) {
  const store = useStore((s) => s.transform)
  const scaleX = props.scaleX ?? store.scaleX
  const scaleY = props.scaleY ?? store.scaleY
  const rotation = props.rotation ?? store.rotation
  const color = getShapeColor('hyperbole')
  const groupRef = useRef<THREE.Group>(null!)
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null!)
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null!)
  const scaleRef = useRef(0)

  const geometry = useMemo(() => {
    const range = 2.5
    const steps = 30
    const makeBranch = (sign: number) => {
      const pts: THREE.Vector3[] = []
      for (let i = -steps; i <= steps; i++) {
        const t = (i / steps) * range
        pts.push(new THREE.Vector3(Math.cosh(t) * 0.8 * scaleX * sign, Math.sinh(t) * 0.8 * scaleY, 0))
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.05, 8, false)
    }
    return mergeGeos([makeBranch(1), makeBranch(-1)])
  }, [scaleX, scaleY])

  useEffect(() => {
    return () => {
      geometry.dispose()
      if (matRef.current) matRef.current.dispose()
      if (wireMatRef.current) wireMatRef.current.dispose()
    }
  }, [geometry])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * rotation * 0.5
      scaleRef.current = Math.min(scaleRef.current + delta * 3, 1)
      groupRef.current.scale.setScalar(scaleRef.current)
    }
  })

  return (
    <group ref={groupRef} scale={0}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial ref={matRef} color={color} emissive={color} emissiveIntensity={0.3}
          metalness={0.15} roughness={0.25} transparent opacity={0.92} side={THREE.DoubleSide}
          clearcoat={0.1} clearcoatRoughness={0.3} />
      </mesh>
      <mesh geometry={geometry}>
        <meshBasicMaterial ref={wireMatRef} color={color} wireframe transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
      <pointLight distance={6} intensity={0.5} color={color} />
    </group>
  )
}

function mergeGeos(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = new THREE.BufferGeometry()
  const positions: number[] = []
  const indices: number[] = []
  let offset = 0
  for (const geo of geos) {
    const pos = geo.getAttribute('position')
    if (!pos) continue
    const arr = pos.array as Float32Array
    for (let i = 0; i < arr.length; i += 3) positions.push(arr[i], arr[i + 1], arr[i + 2])
    const idx = geo.getIndex()
    if (idx) {
      const idxArr = idx.array as Uint16Array
      for (let i = 0; i < idxArr.length; i++) indices.push(idxArr[i] + offset)
    }
    offset += pos.count
    geo.dispose()
  }
  merged.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  if (indices.length) merged.setIndex(indices)
  return merged
}
