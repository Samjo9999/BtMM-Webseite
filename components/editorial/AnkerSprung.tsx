'use client'

import { useEffect } from 'react'

/** Next.js lässt den Hash bei einem Client-Wechsel stehen, ohne dorthin zu scrollen. */
export function AnkerSprung() {
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, '')
    if (!id) return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])
  return null
}
