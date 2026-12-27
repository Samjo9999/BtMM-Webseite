'use client'

import { useEffect, useRef } from 'react'

type Stern = { x: number; y: number; z: number; hell: number; farbe: number; phase: number; dx: number; dy: number; vx: number; vy: number }

const FARBEN = ['150,195,255', '225,238,255', '255,250,242', '255,190,130']
const ANZAHL = 1100
const RADIUS = 190

/** Schwarzer Raum mit wenigen Sternen. Zeiger oder Finger verwischen die Sterne
 *  in ihrer Nähe, danach gleiten sie zurück. Bei reduzierter Bewegung steht das Bild. */
export function SternenRaum() {
  const leinwand = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = leinwand.current
    const buehne = c?.parentElement
    const g = c?.getContext('2d')
    if (!c || !buehne || !g) return
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let saat = 7
    const zufall = () => {
      saat = (saat * 16807) % 2147483647
      return saat / 2147483647
    }
    const sterne: Stern[] = Array.from({ length: ANZAHL }, () => {
      const f = zufall()
      return {
        x: zufall() * 2 - 1, y: zufall() * 2 - 1, z: zufall(), hell: Math.pow(zufall(), 4.5),
        farbe: f < 0.42 ? 0 : f < 0.72 ? 1 : f < 0.86 ? 2 : 3, phase: zufall() * 6.283, dx: 0, dy: 0, vx: 0, vy: 0,
      }
    })
    // Ein weicher Lichtpunkt je Farbe, einmal gezeichnet
    const punkte = FARBEN.map((farbe) => {
      const p = document.createElement('canvas')
      p.width = p.height = 128
      const k = p.getContext('2d')
      if (!k) return p
      const v = k.createRadialGradient(64, 64, 0, 64, 64, 64)
      v.addColorStop(0, 'rgba(255,255,255,1)')
      v.addColorStop(0.07, 'rgba(255,255,255,.95)')
      v.addColorStop(0.16, `rgba(${farbe},.42)`)
      v.addColorStop(0.38, `rgba(${farbe},.09)`)
      v.addColorStop(1, `rgba(${farbe},0)`)
      k.fillStyle = v
      k.fillRect(0, 0, 128, 128)
      return p
    })

    let b = 0
    let h = 0
    let dichte = 1
    const messen = () => {
      const r = buehne.getBoundingClientRect()
      dichte = Math.min(window.devicePixelRatio || 1, 2)
      b = r.width
      h = r.height
      c.width = Math.round(b * dichte)
      c.height = Math.round(h * dichte)
    }

    let zx = -9999
    let zy = -9999
    let schubX = 0
    let schubY = 0
    const zeiger = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      const nx = e.clientX - r.left
      const ny = e.clientY - r.top
      if (zx > -9000) {
        schubX += nx - zx
        schubY += ny - zy
      }
      zx = nx
      zy = ny
    }
    const weg = () => {
      zx = zy = -9999
    }

    let weit = 0
    let vorher = 0
    let bild = 0
    const malen = (jetzt: number) => {
      const dt = Math.min(0.05, vorher ? (jetzt - vorher) / 1000 : 0.016)
      vorher = jetzt
      weit += dt * 0.012
      const sx = Math.max(-70, Math.min(70, schubX))
      const sy = Math.max(-70, Math.min(70, schubY))
      schubX = schubY = 0
      g.setTransform(dichte, 0, 0, dichte, 0, 0)
      g.globalCompositeOperation = 'source-over'
      g.fillStyle = '#000'
      g.fillRect(0, 0, b, h)
      g.globalCompositeOperation = 'lighter'
      g.lineCap = 'round'
      const feld = Math.max(b, h * 1.4)
      const bremse = Math.exp(-2.6 * dt)
      for (const s of sterne) {
        const z = (((s.z - weit) % 1) + 1) % 1
        const tiefe = 0.55 + z * 5
        const px = b / 2 + (s.x * feld * 1.9) / tiefe
        const py = h / 2 + (s.y * feld * 1.9) / tiefe
        if (px < -80 || py < -80 || px > b + 80 || py > h + 80) {
          s.dx = s.dy = s.vx = s.vy = 0
          continue
        }
        const x = px + s.dx
        const y = py + s.dy
        const ax = x - zx
        const ay = y - zy
        const ab = Math.hypot(ax, ay)
        if (ab < RADIUS && (sx || sy)) {
          const n = 1 - ab / RADIUS
          const kraft = n * n * 17
          s.vx += sx * kraft + (ax / (ab + 20)) * n * 60
          s.vy += sy * kraft + (ay / (ab + 20)) * n * 60
        }
        s.vx = (s.vx - s.dx * 5 * dt) * bremse
        s.vy = (s.vy - s.dy * 5 * dt) * bremse
        s.dx += s.vx * dt
        s.dy += s.vy * dt
        const ein = Math.min(1, (1 - z) / 0.2) * Math.min(1, z / 0.06)
        const nah = Math.pow(2 / tiefe, 0.5)
        const licht = Math.min(1, (0.2 + 1.5 * s.hell) * nah) * ein * (1 + 0.14 * Math.sin(jetzt / 900 + s.phase))
        const gross = (5 + 34 * s.hell) * nah
        // Verwischen: Lichtspur gegen die Bewegungsrichtung
        const tempo = Math.hypot(s.vx, s.vy)
        if (tempo > 14) {
          const lang = Math.min(0.24, 60 / tempo + 0.05)
          const ex = x - s.vx * lang
          const ey = y - s.vy * lang
          const v = g.createLinearGradient(x, y, ex, ey)
          const deck = Math.min(0.75, licht * 0.9 + 0.12) * Math.min(1, tempo / 90)
          v.addColorStop(0, `rgba(${FARBEN[s.farbe]},${deck.toFixed(3)})`)
          v.addColorStop(1, `rgba(${FARBEN[s.farbe]},0)`)
          g.strokeStyle = v
          g.lineWidth = Math.max(1, gross * 0.12)
          g.beginPath()
          g.moveTo(x, y)
          g.lineTo(ex, ey)
          g.stroke()
        }
        g.globalAlpha = Math.max(0, Math.min(1, licht))
        g.drawImage(punkte[s.farbe], x - gross / 2, y - gross / 2, gross, gross)
        g.globalAlpha = 1
      }
      if (!ruhig && sichtbar) bild = requestAnimationFrame(malen)
    }

    let sichtbar = true
    const groesse = new ResizeObserver(() => {
      messen()
      if (ruhig) malen(0)
    })
    groesse.observe(buehne)
    const blick = new IntersectionObserver(([e]) => {
      const an = e.isIntersecting
      if (an && !sichtbar && !ruhig) {
        sichtbar = true
        vorher = 0
        bild = requestAnimationFrame(malen)
      } else sichtbar = an
    })
    messen()
    blick.observe(buehne)
    if (ruhig) malen(0)
    else bild = requestAnimationFrame(malen)
    buehne.addEventListener('pointermove', zeiger, { passive: true })
    buehne.addEventListener('pointerleave', weg)
    buehne.addEventListener('pointercancel', weg)
    return () => {
      cancelAnimationFrame(bild)
      groesse.disconnect()
      blick.disconnect()
      buehne.removeEventListener('pointermove', zeiger)
      buehne.removeEventListener('pointerleave', weg)
      buehne.removeEventListener('pointercancel', weg)
    }
  }, [])

  return <canvas ref={leinwand} className="sr-sterne" aria-hidden="true" />
}
