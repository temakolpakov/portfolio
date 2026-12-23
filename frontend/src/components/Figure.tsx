import { useEffect, useRef } from 'react'
import type { Assembly, Frame } from '../data/assembly'

type Callout = {
  label: string
  side: 'left' | 'right'
  top: string
}

type FigureProps = {
  assembly: Assembly
  alt: string
  callouts: Callout[]
}

/** Part of the scroll distance used for assembly; the rest holds the finished frame. */
const ASSEMBLY_SHARE = 0.86
const SMOOTHING_MS = 80
/** Scroll distance for a section that the end of the page keeps from reaching the header. */
const LAST_SECTION_DISTANCE = 200

const clamp = (value: number) => Math.min(1, Math.max(0, value))

function frameAt(frames: Frame[], progress: number): Frame {
  const next = frames.findIndex((frame) => frame[0] >= progress)
  if (next === -1) return frames[frames.length - 1]
  if (next === 0) return frames[0]
  const from = frames[next - 1]
  const to = frames[next]
  const t = (progress - from[0]) / (to[0] - from[0])
  // Dense tracks carry their own easing, sparse ones are eased between frames.
  const k = frames.length > 6 ? t : t * t * (3 - 2 * t)
  return from.map((value, index) => value + (to[index] - value) * k) as Frame
}

function scrollProgress(run: HTMLElement, track: HTMLElement) {
  const header = document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0
  const trackBox = track.getBoundingClientRect()
  const section = track.firstElementChild as HTMLElement
  const pinned = getComputedStyle(section).position === 'sticky'
  const distance = pinned
    ? trackBox.height - section.offsetHeight
    : run.getBoundingClientRect().bottom - trackBox.top - (run.firstElementChild as HTMLElement).offsetHeight
  if (distance <= 0) return 0

  const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
  const travelled = header - trackBox.top
  if (travelled + left < distance) return clamp(1 - left / LAST_SECTION_DISTANCE)
  return clamp(travelled / distance / ASSEMBLY_SHARE)
}

export function Figure({ assembly, alt, callouts }: FigureProps) {
  const runRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const run = runRef.current
    const stage = stageRef.current
    const track = run?.closest<HTMLElement>('.track')
    if (!run || !stage || !track) return

    const nodes = [...stage.querySelectorAll<HTMLElement>('.figure__layer')]
    const labels = [...stage.querySelectorAll<HTMLElement>('.callout')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const target = () => (motion.matches ? 1 : scrollProgress(run, track))
    let shown = target()
    let last = 0
    let request = 0

    const draw = () => {
      const unit = stage.clientWidth / assembly.width
      nodes.forEach((node, index) => {
        const [, x, y, scale, opacity] = frameAt(assembly.layers[index].frames, shown)
        node.style.transform = `translate3d(${x * unit}px, ${y * unit}px, 0) scale(${scale})`
        node.style.opacity = node.dataset.held === 'hide' ? '0' : String(opacity)
      })
      stage.dataset.assembled = shown >= 0.995 ? '1' : '0'
      for (const label of labels) label.style.opacity = String(1 - clamp(shown / 0.3))
    }

    const tick = (now: number) => {
      request = 0
      const goal = target()
      const elapsed = last ? Math.min(now - last, 64) : 16
      last = now
      shown += (goal - shown) * (1 - Math.exp(-elapsed / SMOOTHING_MS))
      if (Math.abs(goal - shown) < 0.001) shown = goal
      draw()
      if (shown === goal) last = 0
      else request = requestAnimationFrame(tick)
    }

    const schedule = () => {
      if (!request) request = requestAnimationFrame(tick)
    }

    draw()
    const resize = new ResizeObserver(() => {
      draw()
      schedule()
    })
    resize.observe(stage)
    const held = new MutationObserver(() => draw())
    for (const node of nodes) {
      held.observe(node, { attributes: true, attributeFilter: ['data-held'] })
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)

    return () => {
      resize.disconnect()
      held.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      if (request) cancelAnimationFrame(request)
    }
  }, [assembly])

  return (
    <div className="figure-run" ref={runRef}>
      <figure className="figure">
        <div className="figure__frame">
          <span className="figure__plus figure__plus--tl" aria-hidden="true" />
          <span className="figure__plus figure__plus--tr" aria-hidden="true" />
          <span className="figure__plus figure__plus--bl" aria-hidden="true" />
          <span className="figure__plus figure__plus--br" aria-hidden="true" />
          <div className="figure__stage" ref={stageRef}>
            <div
              className="figure__layers"
              role="img"
              aria-label={alt}
              style={{ aspectRatio: `${assembly.width} / ${assembly.height}` }}
            >
              {assembly.layers.map((layer) => (
                <img
                  key={layer.name}
                  className="figure__layer"
                  src={layer.src}
                  alt=""
                  style={{
                    left: `${layer.left}%`,
                    top: `${layer.top}%`,
                    width: `${layer.width}%`,
                    opacity: layer.frames[0][4],
                  }}
                />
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
    </div>
  )
}
