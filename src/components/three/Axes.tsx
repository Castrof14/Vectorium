'use client'

import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useStore } from '@/utils/store'

const AXIS_LENGTH = 3

export default function Axes() {
  const { scaleX, scaleY, height } = useStore((s) => s.transform)
  const groupRef = useRef<THREE.Group>(null!)

  const axes = useMemo(() => {
    const dirs: {
      dir: THREE.Vector3
      color: string
      label: string
      scaleFactor: number
    }[] = [
      { dir: new THREE.Vector3(1, 0, 0), color: '#ff3333', label: 'X', scaleFactor: scaleX },
      { dir: new THREE.Vector3(0, 1, 0), color: '#3366ff', label: 'Y', scaleFactor: scaleY },
      { dir: new THREE.Vector3(0, 0, 1), color: '#33ff66', label: 'Z', scaleFactor: 1 },
    ]
    return dirs
  }, [scaleX, scaleY])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.02
    }
  })

  return (
    <group ref={groupRef}>
      {axes.map(({ dir, color, label, scaleFactor }) => {
        const len = AXIS_LENGTH * scaleFactor
        const neg = dir.clone().multiplyScalar(-len * 0.3)
        const pos = dir.clone().multiplyScalar(len)
        return (
      <group key={label}>
        <line>
          <bufferGeometry>
            <bufferAttribute
              args={[new Float32Array([neg.x, neg.y, neg.z, pos.x, pos.y, pos.z]), 3]}
              attach="attributes-position"
            />
          </bufferGeometry>
          <lineBasicMaterial color={color} transparent opacity={0.6} />
        </line>

        <line>
          <bufferGeometry>
            <bufferAttribute
              args={[new Float32Array([neg.x, neg.y, neg.z, pos.x, pos.y, pos.z]), 3]}
              attach="attributes-position"
            />
          </bufferGeometry>
          <lineBasicMaterial color={color} transparent opacity={0.15} linewidth={4} />
        </line>

        <mesh position={pos.clone().add(dir.clone().multiplyScalar(0.25))}>
          <Text
            fontSize={0.3}
            color={color}
            anchorX="center"
            anchorY="middle"
            fontWeight={700}
          >
            {label}
          </Text>
        </mesh>
      </group>
    )
      })}
    </group>
  )
}
