"use client"

import { useId } from "react"

type GradientWaveProps = {
  colors?: string[]
  isPlaying?: boolean
  className?: string
  shadowPower?: number
  darkenTop?: boolean
  noiseSpeed?: number
  noiseFrequency?: [number, number]
  deform?: {
    incline?: number
    offsetTop?: number
    offsetBottom?: number
    noiseFreq?: [number, number]
    noiseAmp?: number
    noiseSpeed?: number
    noiseFlow?: number
    noiseSeed?: number
  }
}

export function GradientWave({
  colors = ["#dfeeff", "#edf7ff", "#d7ebff", "#f4fbff", "#dfeeff"],
  isPlaying = true,
  className = "",
}: GradientWaveProps) {
  const uniqueId = useId().replace(/:/g, "")

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          {colors.map((color, index) => (
            <linearGradient
              key={`${uniqueId}-${index}`}
              id={`waveGradient-${uniqueId}-${index}`}
              x1="0%"
              x2="100%"
              y1="0%"
              y2="0%"
            >
              <stop offset="0%" stopColor={index === 0 ? color : colors[0]} />
              <stop offset="50%" stopColor={color} />
              <stop offset="100%" stopColor={colors[Math.min(index + 1, colors.length - 1)]} />
            </linearGradient>
          ))}
          <filter id={`softBlur-${uniqueId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        <g
          className="wave-layer wave-layer-a"
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        >
          <path
            d="M0,430 C170,360 260,260 440,310 C590,350 640,460 800,455 C970,450 1030,290 1180,300 C1330,310 1380,380 1440,420 L1440,900 L0,900 Z"
            fill={`url(#waveGradient-${uniqueId}-0)`}
            opacity="0.96"
          />
        </g>

        <g
          className="wave-layer wave-layer-b"
          filter={`url(#softBlur-${uniqueId})`}
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        >
          <path
            d="M0,510 C170,445 240,340 410,365 C580,392 660,520 820,518 C990,516 1050,340 1205,360 C1320,373 1385,420 1440,470 L1440,900 L0,900 Z"
            fill={`url(#waveGradient-${uniqueId}-1)`}
            opacity="0.8"
          />
        </g>

        <g
          className="wave-layer wave-layer-c"
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        >
          <path
            d="M0,570 C120,548 240,490 420,505 C630,525 720,640 910,622 C1060,606 1200,500 1440,540 L1440,900 L0,900 Z"
            fill={`url(#waveGradient-${uniqueId}-2)`}
            opacity="0.9"
          />
        </g>
      </svg>

      <style>{`
        .wave-layer {
          transform-origin: center;
          animation: wave-drift 22s ease-in-out infinite alternate;
        }

        .wave-layer-b {
          animation-duration: 28s;
        }

        .wave-layer-c {
          animation-duration: 34s;
        }

        @keyframes wave-drift {
          0% {
            transform: translate3d(-18px, 10px, 0) scaleX(1.02);
          }
          50% {
            transform: translate3d(18px, -12px, 0) scaleX(1.06);
          }
          100% {
            transform: translate3d(-10px, 8px, 0) scaleX(1.04);
          }
        }
      `}</style>
    </div>
  )
}
