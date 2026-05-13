'use client'

import { useRef } from 'react'
import * as THREE from 'three'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useStore } from '@/utils/store'

const VEC_DEFS = [
  { dir: [1, 0, 0] as const, dim: 'x' as const, color: '#ff3333', label: 'i' },
  { dir: [0, 1, 0] as const, dim: 'y' as const, color: '#3366ff', label: 'j' },
  { dir: [0, 0, 1] as const, dim: 'z' as const, color: '#33ff66', label: 'k' },
  { dir: [0.7, 0.7, 0] as const, dim: 'x' as const, color: '#ff8800', label: 'u' },
  { dir: [-0.5, 0.8, 0.3] as const, dim: 'y' as const, color: '#ff44aa', label: 'v' },
]

export default function Vectors() {
  const showVectors = useStore((s) => s.showVectors)
  const { scaleX, scaleY, height, rotation } = useStore((s) => s.transform)
  const groupRef = useRef<THREE.Group>(null!)

  const factor = { x: scaleX, y: scaleY, z: height }

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * rotation * 0.5
  })

  if (!showVectors) return null

  return (
    <group ref={groupRef}>
      {VEC_DEFS.map((v) => {
        const f = factor[v.dim]
        const len = 1.2 * f
        const dx = v.dir[0], dy = v.dir[1], dz = v.dir[2]
        const mag = Math.sqrt(dx * dx + dy * dy + dz * dz)
        const nx = dx / mag, ny = dy / mag, nz = dz / mag
        const hl = 0.2 * Math.min(f, 1.5)
        return (
          <group key={v.label}>
            <ArrowInline
              len={len}
              nx={nx}
              ny={ny}
              nz={nz}
              hl={hl}
              hw={0.12}
              color={v.color}
            />
            <mesh position={[nx * (len + 0.4), ny * (len + 0.4), nz * (len + 0.4)]}>
              <Text fontSize={0.22} color={v.color} anchorX="center" anchorY="middle" fontWeight={700}>
                {v.label}
              </Text>
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function ArrowInline({
  len, nx, ny, nz, hl, hw, color,
}: {
  len: number; nx: number; ny: number; nz: number; hl: number; hw: number; color: string
}) {
  if (len < 0.001) return null

  const shaftLen = Math.max(len - hl, 0.01)
  const dir = new THREE.Vector3(nx, ny, nz)
  const up = new THREE.Vector3(0, 1, 0)
  const q = new THREE.Quaternion().setFromUnitVectors(up, dir)

  const mat = new THREE.MeshPhysicalMaterial({
    color, emissive: color, emissiveIntensity: 0.3,
    metalness: 0.15, roughness: 0.25,
  })

  const g = new THREE.Group()
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, shaftLen, 6), mat)
  shaft.position.y = shaftLen / 2
  g.add(shaft)

  const headMat = mat.clone()
  headMat.emissiveIntensity = 0.4
  const head = new THREE.Mesh(new THREE.ConeGeometry(hw, hl, 10), headMat)
  head.position.y = shaftLen + hl / 2
  g.add(head)

  g.quaternion.copy(q)
  return <primitive object={g} />
}
