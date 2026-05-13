'use client'

import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useStore } from '@/utils/store'
import { getShapeColor } from '@/utils/math'

interface Props {
  scaleX?: number
  height?: number
  rotation?: number
}

export default function ConeShape(props: Props) {
  const store = useStore((s) => s.transform)
  const scaleX = props.scaleX ?? store.scaleX
  const height = props.height ?? store.height
  const rotation = props.rotation ?? store.rotation
  const color = getShapeColor('cone')
  const groupRef = useRef<THREE.Group>(null!)
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null!)
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null!)
  const scaleRef = useRef(0)

  const geometry = useMemo(() => {
    const h = 2.5 * height
    const r = 1.5 * scaleX
    const geo = new THREE.ConeGeometry(r, h, 48, 1, true)
    geo.rotateX(Math.PI / 2)
    return geo
  }, [scaleX, height])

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
