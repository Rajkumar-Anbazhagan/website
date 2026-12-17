'use client'

import { useEffect, useRef } from 'react'

// 3D orbiting sphere animation — inspired by infinite.com / netsolutions.com
// Central glowing sphere, 3 tilted orbital rings with orbiting dots + particle field

export default function OrbitalAnimation(): JSX.Element {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = canvas.offsetWidth
    let H = canvas.offsetHeight
    canvas.width = W * devicePixelRatio
    canvas.height = H * devicePixelRatio
    ctx.scale(devicePixelRatio, devicePixelRatio)

    const resize = () => {
      W = canvas.offsetWidth
      H = canvas.offsetHeight
      canvas.width = W * devicePixelRatio
      canvas.height = H * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)
    }
    window.addEventListener('resize', resize)

    const CX = () => W / 2
    const CY = () => H / 2

    // Orbital rings — each with tilt angle, speed, color, number of dots
    const RINGS = [
      { tiltX: 0.4,  tiltY: 0.0,  r: 140, speed: 0.008, color: '#F4821F', dotCount: 3, dotSize: 4 },
      { tiltX: -0.3, tiltY: 0.5,  r: 190, speed: -0.005, color: '#1B75BC', dotCount: 4, dotSize: 3 },
      { tiltX: 0.6,  tiltY: -0.4, r: 240, speed: 0.004,  color: '#FBB040', dotCount: 2, dotSize: 5 },
    ]

    // Floating particles
    const PARTICLES = Array.from({ length: 80 }, () => ({
      x: Math.random() * 800,
      y: Math.random() * 500,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    // Project 3D point onto 2D canvas using simple perspective
    function project(px: number, py: number, pz: number): [number, number, number] {
      const fov = 500
      const scale = fov / (fov + pz)
      return [CX() + px * scale, CY() + py * scale, scale]
    }

    // Get points along a tilted ring
    function ringPoints(ring: typeof RINGS[0], t: number, segments = 120): [number, number, number][] {
      return Array.from({ length: segments }, (_, i) => {
        const angle = (i / segments) * Math.PI * 2
        // 3D ring in XZ plane, tilted by tiltX (rotation around X) and tiltY (rotation around Y)
        const x0 = ring.r * Math.cos(angle)
        const z0 = ring.r * Math.sin(angle)
        // Tilt around X axis
        const y1 = z0 * Math.sin(ring.tiltX)
        const z1 = z0 * Math.cos(ring.tiltX)
        // Tilt around Y axis
        const x2 = x0 * Math.cos(ring.tiltY) - z1 * Math.sin(ring.tiltY)
        const z2 = x0 * Math.sin(ring.tiltY) + z1 * Math.cos(ring.tiltY)
        return [x2, y1, z2]
      })
    }

    // Get single point on ring at parameter t [0,1]
    function ringPoint(ring: typeof RINGS[0], t: number): [number, number, number] {
      const angle = t * Math.PI * 2
      const x0 = ring.r * Math.cos(angle)
      const z0 = ring.r * Math.sin(angle)
      const y1 = z0 * Math.sin(ring.tiltX)
      const z1 = z0 * Math.cos(ring.tiltX)
      const x2 = x0 * Math.cos(ring.tiltY) - z1 * Math.sin(ring.tiltY)
      const z2 = x0 * Math.sin(ring.tiltY) + z1 * Math.cos(ring.tiltY)
      return [x2, y1, z2]
    }

    let time = 0
    let raf: number

    function tick() {
      ctx.clearRect(0, 0, W, H)

      // Deep dark background gradient
      const bg = ctx.createRadialGradient(CX(), CY(), 0, CX(), CY(), Math.max(W, H) * 0.7)
      bg.addColorStop(0, '#0d1a2e')
      bg.addColorStop(1, '#060d1a')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      // Floating background particles
      PARTICLES.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`
        ctx.fill()
      })

      // Draw rings (back-to-front: sort by average Z)
      RINGS.forEach(ring => {
        const pts = ringPoints(ring, time)

        // Draw ring as dashed arc
        ctx.beginPath()
        pts.forEach((p3d, i) => {
          const [px, py] = project(p3d[0], p3d[1], p3d[2])
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        })
        ctx.closePath()
        ctx.strokeStyle = ring.color
        ctx.globalAlpha = 0.18
        ctx.lineWidth = 1
        ctx.setLineDash([6, 10])
        ctx.stroke()
        ctx.setLineDash([])
        ctx.globalAlpha = 1
      })

      // Draw orbiting dots on rings
      RINGS.forEach(ring => {
        for (let d = 0; d < ring.dotCount; d++) {
          const phase = (time * ring.speed + d / ring.dotCount) % 1
          const [x3, y3, z3] = ringPoint(ring, phase)
          const [px, py, scale] = project(x3, y3, z3)

          // Dot glow
          const grad = ctx.createRadialGradient(px, py, 0, px, py, ring.dotSize * 3 * scale)
          grad.addColorStop(0, ring.color + 'cc')
          grad.addColorStop(1, ring.color + '00')
          ctx.beginPath()
          ctx.arc(px, py, ring.dotSize * 4 * scale, 0, Math.PI * 2)
          ctx.fillStyle = grad
          ctx.fill()

          // Dot core
          ctx.beginPath()
          ctx.arc(px, py, ring.dotSize * scale, 0, Math.PI * 2)
          ctx.fillStyle = '#fff'
          ctx.globalAlpha = 0.9 * scale
          ctx.fill()
          ctx.globalAlpha = 1

          // Tail — draw previous positions fading
          for (let t2 = 1; t2 <= 8; t2++) {
            const tailPhase = ((time * ring.speed + d / ring.dotCount) - t2 * 0.012 + 1) % 1
            const [tx, ty, tz] = ringPoint(ring, tailPhase)
            const [tpx, tpy, tscale] = project(tx, ty, tz)
            ctx.beginPath()
            ctx.arc(tpx, tpy, ring.dotSize * 0.5 * tscale, 0, Math.PI * 2)
            ctx.fillStyle = ring.color
            ctx.globalAlpha = (1 - t2 / 10) * 0.5
            ctx.fill()
            ctx.globalAlpha = 1
          }
        }
      })

      // Central sphere — layered glows
      const sphereR = 52
      // Outer ambient glow
      const outerGlow = ctx.createRadialGradient(CX(), CY(), 0, CX(), CY(), sphereR * 3.5)
      outerGlow.addColorStop(0, 'rgba(27,117,188,0.15)')
      outerGlow.addColorStop(0.5, 'rgba(244,130,31,0.08)')
      outerGlow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.beginPath()
      ctx.arc(CX(), CY(), sphereR * 3.5, 0, Math.PI * 2)
      ctx.fillStyle = outerGlow
      ctx.fill()

      // Sphere body
      const sphereGrad = ctx.createRadialGradient(CX() - 15, CY() - 15, 2, CX(), CY(), sphereR)
      sphereGrad.addColorStop(0, '#4a9eed')
      sphereGrad.addColorStop(0.4, '#1B75BC')
      sphereGrad.addColorStop(0.75, '#0d3d6e')
      sphereGrad.addColorStop(1, '#060d1a')
      ctx.beginPath()
      ctx.arc(CX(), CY(), sphereR, 0, Math.PI * 2)
      ctx.fillStyle = sphereGrad
      ctx.fill()

      // Sphere highlight
      const highlight = ctx.createRadialGradient(CX() - 18, CY() - 18, 0, CX() - 10, CY() - 10, sphereR * 0.5)
      highlight.addColorStop(0, 'rgba(255,255,255,0.35)')
      highlight.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.beginPath()
      ctx.arc(CX(), CY(), sphereR, 0, Math.PI * 2)
      ctx.fillStyle = highlight
      ctx.fill()

      // Sphere rim glow (animated pulse)
      const pulse = 0.6 + 0.4 * Math.sin(time * 0.05)
      ctx.beginPath()
      ctx.arc(CX(), CY(), sphereR, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(251,176,64,${0.3 * pulse})`
      ctx.lineWidth = 2
      ctx.stroke()

      time++
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  )
}
