'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore, type ShapeType } from '@/utils/store'
import MiniScene from '@/scenes/MiniScene'
import { getShapeLabel, getShapeColor } from '@/utils/math'

const shapes: ShapeType[] = ['circle', 'ellipse', 'hyperbole', 'cone']

export default function ComparisonView() {
  const comparisonMode = useStore((s) => s.comparisonMode)
  const setComparisonMode = useStore((s) => s.setComparisonMode)
  const shape = useStore((s) => s.shape)
  const transform = useStore((s) => s.transform)
  const setShape = useStore((s) => s.setShape)
  const setTransform = useStore((s) => s.setTransform)

  const rightShape = useStore((s) => s.rightShape)
  const rightTransform = useStore((s) => s.rightTransform)
  const setRightShape = useStore((s) => s.setRightShape)
  const setRightTransform = useStore((s) => s.setRightTransform)

  const syncRotation = useStore((s) => s.syncRotation)
  const toggleSyncRotation = useStore((s) => s.toggleSyncRotation)

  const [split, setSplit] = useState(50)
  const dragging = useRef(false)

  const handlePointerDown = useCallback(() => { dragging.current = true }, [])
  const handlePointerUp = useCallback(() => { dragging.current = false }, [])

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!dragging.current) return
      const pct = (e.clientX / window.innerWidth) * 100
      setSplit(Math.max(20, Math.min(80, pct)))
    }
    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [handlePointerUp])

  return (
    <AnimatePresence>
      {comparisonMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-40 flex flex-col bg-space-deeper"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-black/20 z-10">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/30">
                Modo Comparação
              </span>
              <button
                onClick={toggleSyncRotation}
                className={`px-3 py-1 rounded-lg text-[10px] font-mono tracking-wider border transition-all cursor-pointer ${
                  syncRotation
                    ? 'bg-space-glow/10 border-space-glow/30 text-space-glow'
                    : 'bg-white/5 border-white/10 text-white/30 hover:text-white/50'
                }`}
              >
                {syncRotation ? 'Sincronizado' : 'Sincronizar Rotação'}
              </button>
            </div>
            <button
              onClick={() => setComparisonMode(false)}
              className="px-4 py-1.5 rounded-lg text-xs bg-white/5 border border-white/10
                text-white/50 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              Sair
            </button>
          </div>

          <div className="flex-1 flex relative overflow-hidden">
            <div className="h-full relative" style={{ width: `${split}%` }}>
              <div className="absolute inset-0">
                <MiniScene shape={shape} transform={transform} />
              </div>
              <div className="absolute top-0 left-0 right-0 px-3 py-2 flex items-center justify-between pointer-events-none z-10">
                <span className="text-xs font-medium" style={{ color: getShapeColor(shape) }}>
                  {getShapeLabel(shape)}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 pointer-events-auto z-10">
                <MiniSliders
                  transform={transform}
                  onChange={setTransform}
                  side="left"
                />
                <div className="mt-2">
                  <MiniShapeSelect
                    selected={shape}
                    onChange={setShape}
                  />
                </div>
              </div>
            </div>

            <div
              className="w-1 bg-white/10 hover:bg-space-glow/50 cursor-col-resize relative z-20 transition-colors flex-shrink-0"
              onPointerDown={handlePointerDown}
              style={{ cursor: 'col-resize' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                <span className="text-[8px] text-white/30">⋮</span>
              </div>
            </div>

            <div className="h-full flex-1 relative">
              <div className="absolute inset-0">
                <MiniScene shape={rightShape} transform={rightTransform} />
              </div>
              <div className="absolute top-0 left-0 right-0 px-3 py-2 flex items-center justify-between pointer-events-none z-10">
                <span className="text-xs font-medium" style={{ color: getShapeColor(rightShape) }}>
                  {getShapeLabel(rightShape)}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 pointer-events-auto z-10">
                <MiniSliders
                  transform={rightTransform}
                  onChange={setRightTransform}
                  side="right"
                />
                <div className="mt-2">
                  <MiniShapeSelect
                    selected={rightShape}
                    onChange={setRightShape}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function MiniSliders({
  transform,
  onChange,
}: {
  transform: { scaleX: number; scaleY: number; height: number; rotation: number }
  onChange: (t: any) => void
  side: string
}) {
  const items = [
    { key: 'scaleX' as const, label: 'X', min: 0.2, max: 3 },
    { key: 'scaleY' as const, label: 'Y', min: 0.2, max: 3 },
    { key: 'height' as const, label: 'H', min: 0.2, max: 3 },
    { key: 'rotation' as const, label: 'R', min: 0, max: 2 },
  ]

  return (
    <div className="flex gap-1.5 p-2 rounded-lg bg-black/40 backdrop-blur-md border border-white/5">
      {items.map((item) => (
        <div key={item.key} className="flex items-center gap-1 flex-1">
          <span className="text-[9px] font-mono text-white/30 w-3">{item.label}</span>
          <input
            type="range"
            min={item.min}
            max={item.max}
            step={0.01}
            value={transform[item.key]}
            onChange={(e) => onChange({ [item.key]: parseFloat(e.target.value) })}
            className="flex-1 h-0.5 appearance-none bg-white/10 rounded-full cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:h-2
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-space-glow
              [&::-webkit-slider-thumb]:shadow-[0_0_6px_rgba(0,212,255,0.5)]
              [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <span className="text-[9px] font-mono text-white/40 w-6 text-right">
            {transform[item.key].toFixed(1)}
          </span>
        </div>
      ))}
    </div>
  )
}

function MiniShapeSelect({
  selected,
  onChange,
}: {
  selected: ShapeType
  onChange: (s: ShapeType) => void
}) {
  return (
    <div className="flex gap-1 p-1 rounded-lg bg-black/40 backdrop-blur-md border border-white/5">
      {shapes.map((s) => (
        <button
          key={s}
          onClick={() => onChange(s)}
          className={`flex-1 px-2 py-1 rounded-md text-[10px] font-medium transition-all cursor-pointer ${
            selected === s
              ? 'text-white'
              : 'text-white/30 hover:text-white/60'
          }`}
          style={selected === s ? { background: `${getShapeColor(s)}20`, color: getShapeColor(s) } : {}}
        >
          {getShapeLabel(s).slice(0, 4)}
        </button>
      ))}
    </div>
  )
}
