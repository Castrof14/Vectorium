'use client'

import { useStore } from '@/utils/store'
import { motion } from 'framer-motion'

export default function ComparisonToggle() {
  const setComparisonMode = useStore((s) => s.setComparisonMode)

  return (
    <motion.button
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 3.6 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => setComparisonMode(true)}
      className="relative px-5 py-3 rounded-2xl text-sm font-medium tracking-wide overflow-hidden
        text-white/50 hover:text-white transition-all duration-300 cursor-pointer whitespace-nowrap group"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.25)'
        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(124,58,237,0.05))'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))'
      }}
    >
      <span className="relative z-10 flex items-center gap-2.5">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="2" y="3" width="9" height="18" rx="1" />
          <rect x="13" y="3" width="9" height="18" rx="1" />
        </svg>
        Comparar
      </span>
    </motion.button>
  )
}
