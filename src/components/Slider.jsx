import React, { useEffect, useState } from 'react'

import G from "../assets/ganesh.png"
import S from "../assets/shiv-sambhu.png"
import R from "../assets/ramdarbar.png"
import K from "../assets/MaaKaali.png"
import H from "../assets/Hanumanji.png"
import left from "../assets/left.png"
import right from "../assets/right.png"

const imgList = [G, R, S, R, K, H]

/* Maroon velvet + zari gold */
const MAROON_DARK = '#3d0710'
const MAROON = '#6b0f1f'
const MAROON_LIGHT = '#8f1b2e'
const GOLD = '#d4a43a'
const GOLD_LIGHT = '#f3d77a'

/* Tied-back drape. The right side is a mirror of the left. */
const Curtain = ({ side }) => {
  const fill = `velvet-${side}`
  const inner = "M82,0 C64,26 32,48 12,64 C20,74 27,86 30,100"

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute top-0 h-full w-[30%] sm:w-[28%] pointer-events-none z-20 drop-shadow-lg ${
        side === 'left' ? 'left-0' : 'right-0 -scale-x-100'
      }`}
    >
      <defs>
        {/* Repeating vertical pleats */}
        <linearGradient id={fill} x1="0" x2="0.12" y1="0" y2="0" spreadMethod="reflect">
          <stop offset="0" stopColor={MAROON_DARK} />
          <stop offset="0.6" stopColor={MAROON} />
          <stop offset="1" stopColor={MAROON_LIGHT} />
        </linearGradient>
      </defs>

      <path d={`${inner} L0,100 L0,0 Z`} fill={`url(#${fill})`} />

      {/* Gold zari edge */}
      <path d={inner} fill="none" stroke={GOLD} strokeWidth="12" vectorEffect="non-scaling-stroke" />
      <path d={inner} fill="none" stroke={GOLD_LIGHT} strokeWidth="4" vectorEffect="non-scaling-stroke" />

      {/* Fringe along the hem */}
      <path d="M0,98 H30" stroke={GOLD} strokeWidth="16" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />

      {/* Tie-back */}
      <rect x="0" y="62" width="14" height="4" rx="1" fill={GOLD} />
    </svg>
  )
}

/* Slim velvet strip across the top with fringe */
const Valance = () => (
  <div aria-hidden="true" className="absolute top-0 left-0 w-full z-20 pointer-events-none">
    <div
      className="h-5 sm:h-8"
      style={{
        borderBottom: `3px solid ${GOLD}`,
        background: `repeating-linear-gradient(90deg, ${MAROON_DARK} 0px, ${MAROON} 10px, ${MAROON_LIGHT} 22px, ${MAROON} 34px, ${MAROON_DARK} 46px)`,
      }}
    />
    <div
      className="h-3"
      style={{
        backgroundImage: `repeating-linear-gradient(90deg, ${GOLD_LIGHT} 0px, ${GOLD} 3px, transparent 3px, transparent 6px)`,
      }}
    />
  </div>
)

const Slider = () => {
  const [currentindex, setcurrentindex] = useState(0)

  const next = () => setcurrentindex((i) => (i + 1) % imgList.length)
  const prev = () => setcurrentindex((i) => (i - 1 + imgList.length) % imgList.length)

  // Restarts after every change, so a manual click gets the full 7 seconds
  useEffect(() => {
    const timer = setTimeout(next, 7000)
    return () => clearTimeout(timer)
  }, [currentindex])

  return (
    <div>
      <div className="img-container lg:h-[89vh] w-full h-[330px] overflow-hidden relative isolate">
        {/* Images are stacked and cross-fade */}
        {imgList.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            className={`absolute inset-0 w-full h-full object-top object-cover scale-110 transition-opacity duration-1000 ${
              i === currentindex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        <Curtain side="left" />
        <Curtain side="right" />
        <Valance />

        <button type="button" aria-label="Previous image" className="absolute z-30 left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 sm:w-16 lg:w-[90px] cursor-pointer" onClick={prev}>
          <img src={left} alt="" className="w-full" />
        </button>

        <button type="button" aria-label="Next image" className="absolute z-30 right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 sm:w-16 lg:w-[90px] cursor-pointer" onClick={next}>
          <img src={right} alt="" className="w-full" />
        </button>
      </div>

      <div className="h-67"></div>
    </div>
  )
}

export default Slider