'use client'

import { useStore } from '@/utils/store'
import { motion, AnimatePresence } from 'framer-motion'
import { useResponsive } from '@/hooks/useResponsive'

export default function JacobianPanel() {
  const { scaleX, scaleY } = useStore((s) => s.transform)
  const jacobian = Math.abs(scaleX * scaleY)
  const { isMobile } = useResponsive()

  if (isMobile) return null

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 3.2 }}
      className="w-48 md:w-56 p-4 md:p-5 rounded-3xl backdrop-blur-xl border"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] mb-3" style={{ color: 'rgba(255,255,255,0.25)' }}>
        Jacobiano |J|
      </h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>|det(T)|</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={jacobian.toFixed(3)}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-sm font-bold font-mono ${
                jacobian > 1.05 ? 'text-green-400' : jacobian < 0.95 ? 'text-red-400' : 'text-space-glow'
              }`}
            >
              {jacobian.toFixed(2)}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <motion.div
            className={`h-full rounded-full ${
              jacobian > 1.05 ? 'bg-green-400' : jacobian < 0.95 ? 'bg-red-400' : 'bg-space-glow'
            }`}
            animate={{ width: `${Math.min(jacobian * 40, 100)}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={jacobian > 1.05 ? 'exp' : jacobian < 0.95 ? 'comp' : 'id'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-mono leading-relaxed" style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            {jacobian > 1.05
              ? '↗ Expansão da área'
              : jacobian < 0.95
              ? '↙ Compressão da área'
              : '→ Área preservada'}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
