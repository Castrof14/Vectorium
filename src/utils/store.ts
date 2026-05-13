import { create } from 'zustand'

export type ShapeType = 'circle' | 'ellipse' | 'hyperbole' | 'cone'

export interface TransformState {
  scaleX: number
  scaleY: number
  height: number
  rotation: number
}

export interface AppState {
  shape: ShapeType
  transform: TransformState
  showIntro: boolean
  showVectors: boolean
  professorOpen: boolean
  mouseCoords: { x: number; y: number; z: number }

  comparisonMode: boolean
  rightShape: ShapeType
  rightTransform: TransformState
  syncRotation: boolean

  setShape: (shape: ShapeType) => void
  setTransform: (t: Partial<TransformState>) => void
  dismissIntro: () => void
  toggleVectors: () => void
  toggleProfessor: () => void
  setMouseCoords: (c: { x: number; y: number; z: number }) => void

  setComparisonMode: (v: boolean) => void
  setRightShape: (s: ShapeType) => void
  setRightTransform: (t: Partial<TransformState>) => void
  toggleSyncRotation: () => void
}

export const useStore = create<AppState>((set) => ({
  shape: 'circle',
  transform: { scaleX: 1, scaleY: 1, height: 1, rotation: 0 },
  showIntro: true,
  showVectors: true,
  professorOpen: false,
  mouseCoords: { x: 0, y: 0, z: 0 },

  comparisonMode: false,
  rightShape: 'ellipse',
  rightTransform: { scaleX: 1, scaleY: 1, height: 1, rotation: 0 },
  syncRotation: false,

  setShape: (shape) => set({ shape }),
  setTransform: (t) =>
    set((s) => ({ transform: { ...s.transform, ...t } })),
  dismissIntro: () => set({ showIntro: false }),
  toggleVectors: () => set((s) => ({ showVectors: !s.showVectors })),
  toggleProfessor: () => set((s) => ({ professorOpen: !s.professorOpen })),
  setMouseCoords: (c) => set({ mouseCoords: c }),

  setComparisonMode: (v) => set({ comparisonMode: v }),
  setRightShape: (s) => set({ rightShape: s }),
  setRightTransform: (t) =>
    set((s) => ({ rightTransform: { ...s.rightTransform, ...t } })),
  toggleSyncRotation: () =>
    set((s) => ({ syncRotation: !s.syncRotation })),
}))
