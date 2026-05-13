'use client'

import { useStore } from '@/utils/store'
import { getShapeEquation, getShapeLabel, getShapeColor, getShapeExplanation } from '@/utils/math'
import { motion, AnimatePresence } from 'framer-motion'
import { useResponsive } from '@/hooks/useResponsive'
import type { ReactNode } from 'react'

function highlightText(text: string, color: string): ReactNode[] {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <span
          key={i}
          className="font-semibold"
          style={{ color }}
        >
          {part}
        </span>
      )
    }
    return part
  })
}

function TopicSection({ title, body, color }: { title: string; body: string; color: string }) {
  return (
    <div>
      <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-1.5" style={{ color: `${color}cc` }}>
        {title}
      </h4>
      <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
        {highlightText(body, color)}
      </p>
    </div>
  )
}

export default function InfoPanel() {
  const shape = useStore((s) => s.shape)
  const { isMobile } = useResponsive()
  const color = getShapeColor(shape)
  const explanation = getShapeExplanation(shape)

  if (isMobile) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={shape}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.4 }}
        className="w-72 md:w-80 p-5 md:p-6 rounded-3xl backdrop-blur-xl border overflow-y-auto"
        style={{
          maxHeight: 'calc(100vh - 8rem)',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
          borderColor: 'rgba(255,255,255,0.08)',
        }}
      >
        <h2 className="text-3xl font-bold mb-3 tracking-tight" style={{ color }}>
          {getShapeLabel(shape)}
        </h2>

        <div
          className="mb-4 p-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.05)' }}
        >
          <span className="font-mono text-base tracking-wider" style={{ color: `${color}dd` }}>
            {getShapeEquation(shape)}
          </span>
        </div>

        <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
          {highlightText(explanation.intro, color)}
        </p>

        <div className="space-y-4">
          {explanation.topics.map((topic, i) => (
            <div key={topic.title}>
              {i > 0 && (
                <div className="h-px mb-4" style={{ background: 'rgba(255,255,255,0.06)' }} />
              )}
              <TopicSection title={topic.title} body={topic.body} color={color} />
            </div>
          ))}
        </div>

        <div className="h-px my-4" style={{ background: 'rgba(255,255,255,0.06)' }} />

        <div className="space-y-2">
          {explanation.keywords.map((kw) => (
            <div key={kw.term} className="flex items-baseline gap-2">
              <span
                className="font-mono text-xs font-bold shrink-0"
                style={{ color }}
              >
                {kw.term}
              </span>
              <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.3)' }}>
                {'\u2192'}
              </span>
              <span className="text-xs leading-snug" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {kw.meaning}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
