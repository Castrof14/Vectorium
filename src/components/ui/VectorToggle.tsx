'use client'

import { useStore } from '@/utils/store'
import { motion } from 'framer-motion'
import { useResponsive } from '@/hooks/useResponsive'

export default function VectorToggle() {
  const showVectors = useStore((s) => s.showVectors)
  const toggleVectors = useStore((s) => s.toggleVectors)
  const { isMobile } = useResponsive()

  return (
    <motion.button
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 3.4 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleVectors}
      className={`p-3.5 rounded-2xl border transition-all duration-300 backdrop-blur-xl
        ${showVectors
          ? 'bg-space-glow/10 border-space-glow/30 text-space-glow'
          : 'bg-white/5 border-white/10 text-white/40 hover:text-white/60'
        }`}
      title={showVectors ? 'Ocultar Vetores' : 'Mostrar Vetores'}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </motion.button>
  )
}
