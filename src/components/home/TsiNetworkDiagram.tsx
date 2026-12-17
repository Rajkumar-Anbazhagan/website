'use client'

// TSI hub network diagram — inspired by vynqorhq.com SVG ecosystem map
// Inner ring (7 services) rotates CW; outer ring (credentials) rotates CCW
// Node labels counter-rotate so text stays upright

export default function TsiNetworkDiagram(): JSX.Element {
  // Inner ring: 7 services evenly spaced, r=145 from center (260,290)
  const inner = [
    { label: 'AI',  color: '#F4821F', stroke: '#F4821F65' },
    { label: 'DE',  color: '#1B75BC', stroke: '#1B75BC65' },
    { label: 'DA',  color: '#FBB040', stroke: '#FBB04065' },
    { label: 'AM',  color: '#F4821F', stroke: '#F4821F65' },
    { label: 'QE',  color: '#1B75BC', stroke: '#1B75BC65' },
    { label: 'CLD', color: '#FBB040', stroke: '#FBB04065' },
    { label: 'TPF', color: '#F4821F', stroke: '#F4821F65' },
  ].map((n, i, arr) => {
    const angle = (i / arr.length) * 2 * Math.PI
    return { ...n, cx: 260 + 145 * Math.cos(angle), cy: 290 + 145 * Math.sin(angle), angle }
  })

  // Outer ring: credentials / context, r=215, 5 nodes
  const outerData = [
    { label: '36+YRS', color: '#FBB040', stroke: '#FBB04055', rx: 9 },
    { label: 'IATA',   color: '#1B75BC', stroke: '#1B75BC55', rx: 9 },
    { label: 'ISO',    color: '#FBB040', stroke: '#FBB04055', rx: 9 },
    { label: 'CSI',    color: '#F4821F', stroke: '#F4821F55', rx: 9 },
    { label: '10B+',   color: '#1B75BC', stroke: '#1B75BC55', rx: 9 },
  ]
  const outerAngles = [28, 108, 185, 258, 332]
  const outer = outerData.map((n, i) => {
    const angle = (outerAngles[i] * Math.PI) / 180
    return { ...n, cx: 260 + 215 * Math.cos(angle), cy: 290 + 215 * Math.sin(angle), angle }
  })

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <style>{`
        @keyframes tsi-spin-cw  { from { transform: rotate(0deg);   } to { transform: rotate(360deg);  } }
        @keyframes tsi-spin-ccw { from { transform: rotate(0deg);   } to { transform: rotate(-360deg); } }
        @keyframes tsi-pulse    { 0%,100% { opacity:.45; r:66; } 50% { opacity:.2; r:72; } }
        @keyframes tsi-travel   { from { stroke-dashoffset: 300; } to { stroke-dashoffset: 0; } }
        @keyframes tsi-dot-fade { 0%,100% { opacity:.12; } 50% { opacity:.55; } }

        .tsi-ring-inner { animation: tsi-spin-cw  55s linear infinite; transform-origin: 260px 290px; }
        .tsi-ring-outer { animation: tsi-spin-ccw 80s linear infinite; transform-origin: 260px 290px; }
        .tsi-node-inner { animation: tsi-spin-ccw 55s linear infinite; transform-origin: 260px 290px; }
        .tsi-node-outer { animation: tsi-spin-cw  80s linear infinite; transform-origin: 260px 290px; }
        .tsi-pulse-ring { animation: tsi-pulse 3s ease-in-out infinite; }
        .tsi-line       { animation: tsi-travel 4s linear infinite; stroke-dasharray: 6 294; }
        .tsi-line-b     { animation: tsi-travel 5.5s linear infinite; stroke-dasharray: 6 294; }
        .tsi-floater    { animation: tsi-dot-fade 3s ease-in-out infinite; }
      `}</style>

      <svg viewBox="0 0 520 580" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[560px]">
        <defs>
          <radialGradient id="tsi-grad-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#FBB040" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FBB040" stopOpacity="0"    />
          </radialGradient>
          <radialGradient id="tsi-grad-blue" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#1B75BC" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1B75BC" stopOpacity="0"    />
          </radialGradient>
        </defs>

        {/* Background glow blobs */}
        <ellipse cx="260" cy="290" rx="210" ry="210" fill="url(#tsi-grad-blue)" />
        <ellipse cx="260" cy="290" rx="120" ry="120" fill="url(#tsi-grad-gold)" />

        {/* Orbit rings */}
        <circle cx="260" cy="290" r="145" stroke="rgba(251,176,64,0.18)"  strokeWidth="1"   strokeDasharray="6 4" />
        <circle cx="260" cy="290" r="215" stroke="rgba(27,117,188,0.15)"  strokeWidth="1.2" strokeDasharray="4 6" />
        <circle cx="260" cy="290" r="88"  stroke="rgba(251,176,64,0.10)"  strokeWidth="1"   />

        {/* Connector lines from center to inner nodes (animated dash travel) */}
        {inner.map((n, i) => (
          <line
            key={i}
            x1="260" y1="290" x2={n.cx} y2={n.cy}
            stroke={n.color} strokeOpacity="0.2" strokeWidth="1"
          />
        ))}
        {inner.map((n, i) => (
          <line
            key={'t'+i}
            x1="260" y1="290" x2={n.cx} y2={n.cy}
            stroke={n.color} strokeOpacity="0.7" strokeWidth="1.2"
            className={i % 2 === 0 ? 'tsi-line' : 'tsi-line-b'}
            style={{ animationDelay: `${i * 0.6}s` }}
          />
        ))}

        {/* Floating background dots */}
        {[
          [80, 120], [430, 90], [60, 450], [470, 420], [160, 530], [390, 520],
          [300, 60], [140, 180], [420, 200], [70, 320], [480, 310],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.5" fill="rgba(251,176,64,0.4)"
            className="tsi-floater" style={{ animationDelay: `${i * 0.4}s` }} />
        ))}

        {/* TSI Central hub */}
        <circle cx="260" cy="290" r="66" fill="none" stroke="rgba(251,176,64,0.4)" strokeWidth="1.5" className="tsi-pulse-ring" />
        <circle cx="260" cy="290" r="56" fill="rgba(10,22,60,0.92)" stroke="rgba(251,176,64,0.4)" strokeWidth="1.5" />
        <circle cx="260" cy="290" r="42" fill="rgba(251,176,64,0.07)" stroke="rgba(251,176,64,0.2)" strokeWidth="1" />
        {/* TSI logo centred in hub — clipPath keeps it inside the circle */}
        <defs>
          <clipPath id="tsi-hub-clip">
            <circle cx="260" cy="290" r="38" />
          </clipPath>
        </defs>
        <image
          href="/tsi-logomark.png"
          x="224" y="262"
          width="72" height="56"
          clipPath="url(#tsi-hub-clip)"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Inner ring — rotates CW; each node text counter-rotates */}
        <g className="tsi-ring-inner">
          {inner.map((n, i) => (
            <g key={i} className="tsi-node-inner">
              <circle cx={n.cx} cy={n.cy} r="20" fill="#060e22" stroke={n.stroke} strokeWidth="1.5" />
              <text x={n.cx} y={n.cy + 4} textAnchor="middle"
                fill={n.color} fontFamily="Inter,sans-serif" fontSize="8.5" fontWeight="800">
                {n.label}
              </text>
            </g>
          ))}
        </g>

        {/* Outer ring — rotates CCW; nodes counter-rotate */}
        <g className="tsi-ring-outer">
          {outer.map((n, i) => (
            <g key={i} className="tsi-node-outer">
              <rect x={n.cx - 20} y={n.cy - 13} width="40" height="26" rx={n.rx}
                fill="#060e22" stroke={n.stroke} strokeWidth="1.5" />
              <text x={n.cx} y={n.cy + 4} textAnchor="middle"
                fill={n.color} fontFamily="Inter,sans-serif" fontSize="7.5" fontWeight="800">
                {n.label}
              </text>
            </g>
          ))}
        </g>

        {/* Stats bar at bottom */}
        <g>
          <rect x="40" y="528" width="440" height="42" rx="10" fill="rgba(27,117,188,0.08)" stroke="rgba(251,176,64,0.12)" strokeWidth="1" />
          {[
            { val: '7',    sub: 'Practice Areas', x: 110 },
            { val: '36+',  sub: 'Years',           x: 220 },
            { val: 'AI',   sub: 'Native Delivery', x: 330 },
            { val: 'CSI',  sub: 'Backed',           x: 430 },
          ].map((s, i) => (
            <g key={i}>
              <text x={s.x} y="545" textAnchor="middle" fill="#FBB040"
                fontFamily="Inter,sans-serif" fontSize="11" fontWeight="900">{s.val}</text>
              <text x={s.x} y="559" textAnchor="middle" fill="rgba(255,255,255,0.4)"
                fontFamily="Inter,sans-serif" fontSize="8">{s.sub}</text>
            </g>
          ))}
        </g>

      </svg>
    </div>
  )
}
