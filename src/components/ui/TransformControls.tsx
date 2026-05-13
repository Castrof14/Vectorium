'use client'

import { useStore } from '@/utils/store'
import { motion } from 'framer-motion'
import { useResponsive } from '@/hooks/useResponsive'

const sliders = [
  { key: 'scaleX' as const, label: 'Escala X', min: 0.2, max: 3, step: 0.01, color: '#00d4ff' },
  { key: 'scaleY' as const, label: 'Escala Y', min: 0.2, max: 3, step: 0.01, color: '#a855f7' },
  { key: 'height' as const, label: 'Altura', min: 0.2, max: 3, step: 0.01, color: '#f59e0b' },
  { key: 'rotation' as const, label: 'Rotação', min: 0, max: 2, step: 0.01, color: '#f97316' },
]

export default function TransformControls() {
  const transform = useStore((s) => s.transform)
  const set = useStore((s) => s.setTransform)
  const { isMobile } = useResponsive()

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 2.8 }}
      className={`flex gap-4 p-4 rounded-2xl backdrop-blur-xl border ${
        isMobile ? 'flex-nowrap overflow-x-auto mx-2' : ''
      }`}
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      {sliders.map((s) => {
        const val = (transform[s.key] - s.min) / (s.max - s.min)
        return (
          <div key={s.key} className={`flex flex-col items-center gap-1.5 ${isMobile ? 'min-w-[70px]' : 'min-w-[100px]'}`}>
            <label className="text-[11px] font-medium uppercase tracking-wider font-mono" style={{ color: `${s.color}80` }}>
              {s.label}
            </label>
            <div className="relative w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="absolute left-0 top-0 h-full rounded-full transition-all duration-150"
                style={{ width: `${val * 100}%`, background: `linear-gradient(90deg, ${s.color}, ${s.color}88)` }}
              />
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={transform[s.key]}
                onChange={(e) => set({ [s.key]: parseFloat(e.target.value) })}
                className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
                  [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(0,212,255,0.4)]
                  [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2
                  [&::-webkit-slider-thumb]:border-space-glow/50"
                style={{ zIndex: 2 }}
              />
            </div>
            <span className="text-xs font-mono" style={{ color: `${s.color}99` }}>
              {transform[s.key].toFixed(2)}
            </span>
          </div>
        )
      })}
    </motion.div>
  )
}
