'use client'

import { useStore, type ShapeType } from '@/utils/store'
import { motion } from 'framer-motion'
import { getShapeLabel } from '@/utils/math'
import { useResponsive } from '@/hooks/useResponsive'
import { getShapeColor } from '@/utils/math'

const shapes: { id: ShapeType; icon: string }[] = [
  { id: 'circle', icon: '○' },
  { id: 'ellipse', icon: '⬮' },
  { id: 'hyperbole', icon: '⌓' },
  { id: 'cone', icon: '▲' },
]

export default function ShapeSelector() {
  const active = useStore((s) => s.shape)
  const set = useStore((s) => s.setShape)
  const { isMobile } = useResponsive()

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 2.5 }}
      className={`flex gap-2 p-2 rounded-2xl backdrop-blur-xl border ${
        isMobile ? 'flex-nowrap overflow-x-auto mx-3' : ''
      }`}
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      {shapes.map((s) => (
        <button
          key={s.id}
          onClick={() => set(s.id)}
          className={`relative px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
            active === s.id ? 'text-white' : 'text-white/40 hover:text-white/70'
          }`}
        >
          {active === s.id && (
            <motion.div
              layoutId="shape-bg"
              className="absolute inset-0 rounded-xl border"
              style={{
                background: `linear-gradient(to bottom, ${getShapeColor(s.id)}20, ${getShapeColor(s.id)}10)`,
                borderColor: `${getShapeColor(s.id)}40`,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2.5">
            <span className="text-lg">{s.icon}</span>
            {!isMobile && <span>{getShapeLabel(s.id)}</span>}
          </span>
        </button>
      ))}
    </motion.div>
  )
}
