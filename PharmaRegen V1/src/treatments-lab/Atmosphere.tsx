import type { DesignId } from './config'
import './backgrounds.css'

export function Atmosphere({
  bg,
  animationsEnabled
}: {
  bg: DesignId
  animationsEnabled: boolean
}) {
  return (
    <div
      className="tlab-atmo"
      data-bg={bg}
      data-motion={animationsEnabled ? 'on' : 'off'}
      aria-hidden="true"
    >
      <div className="tlab-atmo-layer tlab-atmo-layer--1" />
      <div className="tlab-atmo-layer tlab-atmo-layer--2" />
      <div className="tlab-atmo-veil" />
      <div className="tlab-atmo-grain" />
    </div>
  )
}
