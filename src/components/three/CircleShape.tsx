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

export default function CircleShape(props: Props) {
  const store = useStore((s) => s.transform)
  const scaleX = props.scaleX ?? store.scaleX
  const scaleY = props.scaleY ?? store.scaleY
  const rotation = props.rotation ?? store.rotation
  const color = getShapeColor('circle')
  const groupRef = useRef<THREE.Group>(null!)
  const meshRef = useRef<THREE.Mesh>(null!)
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null!)
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null!)
  const scaleRef = useRef(0)

  const geometry = useMemo(() => {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i <= 64; i++) {
      const t = (i / 64) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(t) * scaleX, Math.sin(t) * scaleY, 0))
    }
    const curve = new THREE.CatmullRomCurve3(pts, true)
    return new THREE.TubeGeometry(curve, 64, 0.06, 8, true)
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
      <mesh ref={meshRef} geometry={geometry}>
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
