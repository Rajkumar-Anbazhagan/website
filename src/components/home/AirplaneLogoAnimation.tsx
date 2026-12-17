'use client'

import { useEffect, useRef } from 'react'

const W = 360, H = 360
const CX = W / 2, CY = H / 2

type Pt = [number, number]
type Arm = { color: string; pts: [Pt, Pt, Pt, Pt] }

// 4 arms of the TSI logo pinwheel — each a cubic bezier from near-center outward
const ARMS: Arm[] = [
  // Orange — top-right
  { color: '#F4821F', pts: [[CX+10, CY-10], [CX+65, CY-65], [CX+125, CY-45], [CX+115, CY-125]] },
  // Red — bottom-right
  { color: '#E63E2A', pts: [[CX+10, CY+10], [CX+65, CY+65], [CX+45, CY+125], [CX+125, CY+115]] },
  // Blue — bottom-left
  { color: '#1B75BC', pts: [[CX-10, CY+10], [CX-65, CY+65], [CX-125, CY+45], [CX-115, CY+125]] },
  // Gold — top-left
  { color: '#FBB040', pts: [[CX-10, CY-10], [CX-65, CY-65], [CX-45, CY-125], [CX-125, CY-115]] },
]

// Total animation: each arm takes STEPS frames; loop after all arms done + pause
const STEPS = 90   // frames per arm
const PAUSE = 60   // frames to hold logo before restarting

function bezier(pts: [Pt, Pt, Pt, Pt], t: number): Pt {
  const [p0, p1, p2, p3] = pts, m = 1 - t
  return [
    m*m*m*p0[0] + 3*m*m*t*p1[0] + 3*m*t*t*p2[0] + t*t*t*p3[0],
    m*m*m*p0[1] + 3*m*m*t*p1[1] + 3*m*t*t*p2[1] + t*t*t*p3[1],
  ]
}

function tangent(pts: [Pt, Pt, Pt, Pt], t: number): Pt {
  const [p0, p1, p2, p3] = pts, m = 1 - t
  return [
    3*(m*m*(p1[0]-p0[0]) + 2*m*t*(p2[0]-p1[0]) + t*t*(p3[0]-p2[0])),
    3*(m*m*(p1[1]-p0[1]) + 2*m*t*(p2[1]-p1[1]) + t*t*(p3[1]-p2[1])),
  ]
}

type Puff = { x: number; y: number; r: number; color: string; life: number; maxLife: number }

function drawAirplane(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(1.1, 1.1)
  // fuselage
  ctx.beginPath()
  ctx.moveTo(14, 0)
  ctx.lineTo(-10, -5)
  ctx.lineTo(-8, 0)
  ctx.lineTo(-10, 5)
  ctx.closePath()
  ctx.fillStyle = '#fff'
  ctx.fill()
  // left wing
  ctx.beginPath()
  ctx.moveTo(2, 0)
  ctx.lineTo(-4, -14)
  ctx.lineTo(-9, -1)
  ctx.closePath()
  ctx.fillStyle = '#e2e8f0'
  ctx.fill()
  // right wing
  ctx.beginPath()
  ctx.moveTo(2, 0)
  ctx.lineTo(-4, 14)
  ctx.lineTo(-9, 1)
  ctx.closePath()
  ctx.fillStyle = '#e2e8f0'
  ctx.fill()
  // tail
  ctx.beginPath()
  ctx.moveTo(-8, 0)
  ctx.lineTo(-13, -7)
  ctx.lineTo(-10, 0)
  ctx.lineTo(-13, 7)
  ctx.closePath()
  ctx.fillStyle = '#cbd5e1'
  ctx.fill()
  ctx.restore()
}

export default function AirplaneLogoAnimation(): JSX.Element {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame = 0
    let puffs: Puff[] = []
    let raf: number

    // Pre-draw the logo outline faintly as a guide
    function drawGuide() {
      ctx.save()
      ctx.globalAlpha = 0.07
      ARMS.forEach(arm => {
        ctx.beginPath()
        ctx.moveTo(arm.pts[0][0], arm.pts[0][1])
        ctx.bezierCurveTo(arm.pts[1][0], arm.pts[1][1], arm.pts[2][0], arm.pts[2][1], arm.pts[3][0], arm.pts[3][1])
        ctx.strokeStyle = arm.color
        ctx.lineWidth = 10
        ctx.lineCap = 'round'
        ctx.stroke()
      })
      ctx.restore()
    }

    function tick() {
      ctx.clearRect(0, 0, W, H)

      // Dark background
      ctx.fillStyle = '#0F172A'
      ctx.fillRect(0, 0, W, H)

      // Faint logo guide
      drawGuide()

      // Centre white dot
      ctx.beginPath()
      ctx.arc(CX, CY, 6, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      ctx.fill()

      const totalFrames = ARMS.length * STEPS + PAUSE
      const loopFrame = frame % totalFrames
      const armIdx = Math.min(Math.floor(loopFrame / STEPS), ARMS.length - 1)
      const isInPause = loopFrame >= ARMS.length * STEPS

      // Draw completed arms as solid trails
      for (let a = 0; a < armIdx; a++) {
        ctx.beginPath()
        ctx.moveTo(ARMS[a].pts[0][0], ARMS[a].pts[0][1])
        ctx.bezierCurveTo(ARMS[a].pts[1][0], ARMS[a].pts[1][1], ARMS[a].pts[2][0], ARMS[a].pts[2][1], ARMS[a].pts[3][0], ARMS[a].pts[3][1])
        ctx.strokeStyle = ARMS[a].color
        ctx.lineWidth = isInPause ? 5 : 4
        ctx.lineCap = 'round'
        ctx.globalAlpha = isInPause ? 0.95 : 0.8
        ctx.stroke()
        ctx.globalAlpha = 1

        // Arrowhead at tip
        const tip = ARMS[a].pts[3]
        const pre = bezier(ARMS[a].pts, 0.95)
        const ang = Math.atan2(tip[1] - pre[1], tip[0] - pre[0])
        ctx.save()
        ctx.translate(tip[0], tip[1])
        ctx.rotate(ang)
        ctx.beginPath()
        ctx.moveTo(10, 0)
        ctx.lineTo(-6, -5)
        ctx.lineTo(-6, 5)
        ctx.closePath()
        ctx.fillStyle = ARMS[a].color
        ctx.globalAlpha = isInPause ? 0.95 : 0.8
        ctx.fill()
        ctx.restore()
        ctx.globalAlpha = 1
      }

      // Animate current arm
      if (!isInPause) {
        const arm = ARMS[armIdx]
        const tLocal = (loopFrame - armIdx * STEPS) / STEPS
        const t = Math.min(tLocal, 1)
        const [px, py] = bezier(arm.pts, t)
        const [tx, ty] = tangent(arm.pts, Math.min(t + 0.01, 1))
        const angle = Math.atan2(ty, tx)

        // Emit smoke puff
        if (frame % 2 === 0) {
          puffs.push({ x: px, y: py, r: 3 + Math.random() * 3, color: arm.color, life: 40, maxLife: 40 })
        }

        // Draw puffs
        puffs = puffs.filter(p => p.life > 0)
        puffs.forEach(p => {
          const a = p.life / p.maxLife
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * (1 + (1 - a) * 1.5), 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = a * 0.7
          ctx.fill()
          ctx.globalAlpha = 1
          p.life--
          p.r += 0.3
        })

        drawAirplane(ctx, px, py, angle)
      } else {
        // Pause: draw all arms complete, puff clears
        ARMS.forEach(arm => {
          const tip = arm.pts[3]
          const pre = bezier(arm.pts, 0.95)
          const ang = Math.atan2(tip[1] - pre[1], tip[0] - pre[0])
          ctx.save()
          ctx.translate(tip[0], tip[1])
          ctx.rotate(ang)
          ctx.beginPath()
          ctx.moveTo(10, 0)
          ctx.lineTo(-6, -5)
          ctx.lineTo(-6, 5)
          ctx.closePath()
          ctx.fillStyle = arm.color
          ctx.globalAlpha = 0.95
          ctx.fill()
          ctx.restore()
          ctx.globalAlpha = 1
        })
        // Clear puffs during pause
        puffs = []
      }

      frame++
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="relative flex items-center justify-center">
      <div className="text-[12px] font-mono text-white/30 tracking-widest absolute top-3 left-4 uppercase">
        TSI Logo Formation
      </div>
      <canvas
        ref={ref}
        width={W}
        height={H}
        className="rounded-2xl"
        style={{ background: '#0F172A' }}
      />
    </div>
  )
}
