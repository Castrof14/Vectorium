'use client'

import { useRef, useEffect, useState } from 'react'
import { useStore } from '@/utils/store'
import { motion } from 'framer-motion'
import { useResponsive } from '@/hooks/useResponsive'

export default function MouseCoordsPanel() {
  const rawCoords = useStore((s) => s.mouseCoords)
  const smoothX = useRef(0)
  const smoothY = useRef(0)
  const smoothZ = useRef(0)
  const [display, setDisplay] = useState({ x: '0.00', y: '0.00', z: '0.00' })
  const { isMobile } = useResponsive()

  useEffect(() => {
    let raf: number
    const animate = () => {
      smoothX.current += (rawCoords.x - smoothX.current) * 0.15
      smoothY.current += (rawCoords.y - smoothY.current) * 0.15
      smoothZ.current += (rawCoords.z - smoothZ.current) * 0.15
      setDisplay({
        x: smoothX.current.toFixed(2),
        y: smoothY.current.toFixed(2),
        z: smoothZ.current.toFixed(2),
      })
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [rawCoords])

  if (isMobile) return null

  const isActive = Math.abs(rawCoords.x) > 0.01 || Math.abs(rawCoords.y) > 0.01

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: isActive ? 1 : 0.4, y: 0 }}
      transition={{ duration: 0.3 }}
      className="absolute bottom-28 left-6 z-30 px-5 py-4 rounded-2xl backdrop-blur-xl border font-mono"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium" style={{ color: 'rgba(255,255,255,0.2)' }}>
          Coordenadas
        </span>
        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />}
      </div>
      <div className="space-y-1.5">
        <CoordRow label="X" value={display.x} color="text-red-400" />
        <CoordRow label="Y" value={display.y} color="text-blue-400" />
        <CoordRow label="Z" value={display.z} color="text-green-400" />
      </div>
    </motion.div>
  )
}

function CoordRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`w-5 font-bold text-sm ${color}`}>{label}</span>
      <span className="text-sm tracking-wider" style={{ color: 'rgba(255,255,255,0.7)' }}>{value}</span>
    </div>
  )
}
