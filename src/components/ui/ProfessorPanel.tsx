'use client'

import { useStore } from '@/utils/store'
import {
  getShapeLabel,
  getShapeEquation,
  getShapeColor,
  getProfessorContent,
} from '@/utils/math'
import { motion, AnimatePresence } from 'framer-motion'
import { useResponsive } from '@/hooks/useResponsive'

export default function ProfessorPanel() {
  const open = useStore((s) => s.professorOpen)
  const toggle = useStore((s) => s.toggleProfessor)
  const shape = useStore((s) => s.shape)
  const transform = useStore((s) => s.transform)
  const { isMobile } = useResponsive()

  if (isMobile) return null

  const color = getShapeColor(shape)
  const content = getProfessorContent(shape)

  const transformDesc = []
  if (transform.scaleX !== 1)
    transformDesc.push(`Escala X ${transform.scaleX > 1 ? 'aumentada' : 'reduzida'} em ${Math.abs(transform.scaleX).toFixed(2)}x`)
  if (transform.scaleY !== 1)
    transformDesc.push(`Escala Y ${transform.scaleY > 1 ? 'aumentada' : 'reduzida'} em ${Math.abs(transform.scaleY).toFixed(2)}x`)
  if (transform.height !== 1)
    transformDesc.push(`Altura ${transform.height > 1 ? 'aumentada' : 'reduzida'} em ${Math.abs(transform.height).toFixed(2)}x`)
  if (transform.rotation > 0.01)
    transformDesc.push(`Rotação aplicada: ${(transform.rotation * 180).toFixed(0)}°`)

  return (
    <>
      <button
        onClick={toggle}
        className="fixed top-1/2 -translate-y-1/2 left-0 z-40 px-2 py-8 rounded-r-xl
          bg-white/5 backdrop-blur-xl border border-white/10 border-l-0
          hover:bg-white/10 transition-all duration-300 group cursor-pointer"
        style={{ writingMode: 'vertical-lr' as any, textOrientation: 'mixed' }}
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-white/30 group-hover:text-white/60 font-medium">
          Professor
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm"
              onClick={toggle}
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 z-40 h-full w-80 max-w-[85vw] overflow-hidden
                bg-space-deeper/95 backdrop-blur-2xl border-r border-white/10"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/40">
                    Modo Professor
                  </span>
                </div>
                <button
                  onClick={toggle}
                  className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center
                    text-white/30 hover:text-white/60 transition-all cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div className="h-full overflow-y-auto pb-20 px-5">
                <div className="pt-6 space-y-5">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight" style={{ color }}>
                      {getShapeLabel(shape)}
                    </h2>
                    <div className="mt-2 p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="font-mono text-base tracking-wider text-white/80">
                        {getShapeEquation(shape)}
                      </span>
                    </div>
                  </div>

                  <Section title="Definição Matemática">
                    <p className="text-sm text-white/60 leading-relaxed">
                      {content.detail}
                    </p>
                  </Section>

                  <Section title="Transformação Atual">
                    <div className="space-y-1">
                      <p className="text-sm text-white/50 leading-relaxed">
                        {transformDesc.length > 0
                          ? transformDesc.map((d, i) => (
                              <span key={i}>
                                {i > 0 && <br />}• {d}
                              </span>
                            ))
                          : 'Nenhuma transformação aplicada.'}
                      </p>
                      <div className="mt-2 p-2 rounded-lg bg-white/5 border border-white/5">
                        <p className="text-[11px] text-white/30 font-mono">
                          {content.transformNote}
                        </p>
                      </div>
                    </div>
                  </Section>

                  <Section title="Aplicações Reais">
                    <ul className="space-y-2">
                      {content.applications.map((app, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: color }}
                          />
                          {app}
                        </li>
                      ))}
                    </ul>
                  </Section>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-white/20 mb-2.5 font-sans">
        {title}
      </h3>
      {children}
    </div>
  )
}
