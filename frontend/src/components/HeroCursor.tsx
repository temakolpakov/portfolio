import { useEffect, useRef } from 'react'
import cursorBase from '../assets/art/hero-cursor-base.png'
import cursorBaseScrews from '../assets/art/hero-cursor-base-screws.png'
import cursorMid from '../assets/art/hero-cursor-mid.png'
import cursorMidScrews from '../assets/art/hero-cursor-mid-screws.png'
import cursorRequest from '../assets/art/hero-cursor-request.png'
import cursorRequestScrews from '../assets/art/hero-cursor-request-screws.png'
import cursorTop from '../assets/art/hero-cursor-top.png'
import cursorTopScrews from '../assets/art/hero-cursor-top-screws.png'

type Callout = {
  label: string
  side: 'left' | 'right'
  top: string
}

type HeroCursorProps = {
  alt: string
  callouts: Callout[]
}

const layers = [
  { key: 'base', src: cursorBase, screws: cursorBaseScrews, x: -0.509, y: -24.464 },
  { key: 'mid', src: cursorMid, screws: cursorMidScrews, x: -0.17, y: -9.962 },
  { key: 'request', src: cursorRequest, screws: cursorRequestScrews, x: -0.509, y: 5.927 },
  { key: 'top', src: cursorTop, screws: cursorTopScrews, x: 0.34, y: 23.581 },
] as const

function assemblyDistance() {
  return window.innerWidth < 700 ? 168 : 220
}

export function HeroCursor({ alt, callouts }: HeroCursorProps) {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const nodes = [...stage.querySelectorAll<HTMLElement>('[data-assemble]')]
    const screws = [...stage.querySelectorAll<HTMLElement>('[data-screw]')]
    const labels = [...stage.querySelectorAll<HTMLElement>('.callout')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const apply = () => {
      frame = 0
      if (motion.matches) {
        for (const node of nodes) node.style.transform = 'none'
        for (const screw of screws) screw.style.opacity = '1'
        for (const label of labels) label.style.opacity = '1'
        return
      }

      const progress = Math.min(1, Math.max(0, (window.scrollY - 12) / assemblyDistance()))
      for (const node of nodes) {
        const x = Number(node.dataset.x) * progress
        const y = Number(node.dataset.y) * progress
        node.style.transform = `translate3d(${x}%, ${y}%, 0)`
      }

      const fade = Math.min(1, progress / 0.42)
      const screwFade = Math.min(1, progress / 0.55)
      for (const label of labels) label.style.opacity = String(1 - fade)
      for (const screw of screws) screw.style.opacity = String(1 - screwFade)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', apply)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', apply)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <figure className="figure">
      <div className="figure__frame">
        <span className="figure__plus figure__plus--tl" aria-hidden="true" />
        <span className="figure__plus figure__plus--tr" aria-hidden="true" />
        <span className="figure__plus figure__plus--bl" aria-hidden="true" />
        <span className="figure__plus figure__plus--br" aria-hidden="true" />
        <div className="figure__stage" ref={stageRef}>
          <div className="cursor-stack" role="img" aria-label={alt}>
            <img className="cursor-stack__sizer" src={cursorBase} alt="" aria-hidden="true" />
            {layers.map((layer, index) => (
              <span key={layer.key}>
                <img
                  className="cursor-layer"
                  src={layer.src}
                  alt=""
                  data-assemble=""
                  data-x={layer.x}
                  data-y={layer.y}
                  style={{ zIndex: index + 1 }}
                />
                <img
                  className="cursor-layer"
                  src={layer.screws}
                  alt=""
                  data-assemble=""
                  data-screw=""
                  data-x={layer.x}
                  data-y={layer.y}
                  style={{ zIndex: index + 1 }}
                />
              </span>
            ))}
          </div>
          {callouts.map((callout) => (
            <figcaption
              key={callout.label}
              className={`callout callout--${callout.side}`}
              style={{ top: callout.top }}
            >
              <span>{callout.label}</span>
            </figcaption>
          ))}
        </div>
      </div>
    </figure>
  )
}
