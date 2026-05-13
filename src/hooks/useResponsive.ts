'use client'

import { useState, useEffect } from 'react'

export type Device = 'mobile' | 'tablet' | 'desktop'

export function useResponsive(): { device: Device; isMobile: boolean; isTablet: boolean; isDesktop: boolean } {
  const [device, setDevice] = useState<Device>('desktop')

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      if (w < 640) setDevice('mobile')
      else if (w < 1024) setDevice('tablet')
      else setDevice('desktop')
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return {
    device,
    isMobile: device === 'mobile',
    isTablet: device === 'tablet',
    isDesktop: device === 'desktop',
  }
}
