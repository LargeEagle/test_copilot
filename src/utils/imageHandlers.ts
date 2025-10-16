import React from 'react'

export const svgFallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
    <rect width="100%" height="100%" fill="#eee"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#777" font-size="24">
      Image unavailable
    </text>
  </svg>`
)

export const onImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>): void => {
  if (!e?.currentTarget) return
  e.currentTarget.onerror = null
  e.currentTarget.src = svgFallback
}