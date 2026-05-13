'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/utils/store'

const SYMBOLS = ['+', '−', '×', '÷', '∫', 'π', 'Σ', '√', '∞', 'θ', 'α', 'β', '∂', '∇']

export default function IntroAnimation() {
  const dismiss = useStore((s) => s.dismissIntro)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const particles = useMemo(() => {
    if (!mounted) return []
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      size: 10 + Math.random() * 20,
      delay: Math.random() * 8,
      duration: 12 + Math.random() * 12,
      drift: (Math.random() - 0.5) * 40,
    }))
  }, [mounted])

  if (!mounted) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(5,5,12,0.65) 0%, rgba(5,5,8,0.85) 60%, rgba(5,5,8,0.95) 100%)',
          pointerEvents: 'auto',
        }}
      >
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute font-mono select-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              fontSize: p.size,
              color: 'rgba(255,255,255,0.04)',
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, p.drift * 0.3, p.drift * 0.5, p.drift * 0.3, 0],
              opacity: [0.02, 0.06, 0.02],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {p.symbol}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center px-6 relative z-10"
        >
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[10px] sm:text-[11px] font-mono tracking-[0.4em] uppercase mb-8"
            style={{ color: 'rgba(0, 212, 255, 0.4)' }}
          >
            Visualização Interativa
          </motion.div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-4 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-cyan-300 via-white to-purple-400 bg-clip-text text-transparent">
              Transformações
            </span>
            <br />
            <span
              className="text-2xl sm:text-4xl md:text-5xl font-light"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              Geométricas &amp; Cônicas
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="text-sm md:text-base mt-5 max-w-lg mx-auto font-light leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            Geometria Analítica &amp; Visualização 3D Interativa
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4 }}
            onClick={dismiss}
            className="mt-12 px-10 py-3.5 rounded-full text-sm font-medium tracking-wide
              transition-all duration-500 group cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0,212,255,0.1)'
              e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
            }}
          >
            <span className="flex items-center gap-3">
              Explorar
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
            onClick={dismiss}
            className="mt-6 text-[11px] font-mono tracking-wider cursor-pointer"
            style={{ color: 'rgba(255,255,255,0.15)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.15)')}
          >
            Pular Introdução
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 text-[10px] font-mono tracking-wider"
          style={{ color: 'rgba(255,255,255,0.06)' }}
        >
          Cálculo II · Universidade
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
