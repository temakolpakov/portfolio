import boxes from '../assets/art/layers/boxes.json'

const urls = import.meta.glob<string>('../assets/art/layers/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

type LayerName = keyof typeof boxes

/** Scroll progress, then offset in source pixels, scale and opacity. */
export type Frame = [at: number, x: number, y: number, scale: number, opacity: number]

export type Layer = {
  name: LayerName
  src: string
  left: number
  top: number
  width: number
  frames: Frame[]
}

export type Assembly = {
  width: number
  height: number
  layers: Layer[]
}

function layer(name: LayerName, frames: Frame[]): Layer {
  const [left, top, width] = boxes[name]
  return { name, src: urls[`../assets/art/layers/${name}.webp`], left, top, width, frames }
}

/** The finished part: slides to the centre, then its clean version fades in on top. */
function lid(id: 'hero' | 'clients' | 'works' | 'skills' | 'contact', y: number): Layer[] {
  return [
    layer(`${id}-top`, [[0, 0, 0, 1, 1], [0.8, 0, y, 1, 1]]),
    layer(`${id}-final`, [[0, 0, 0, 1, 0], [0.8, 0, y, 1, 0], [0.94, 0, y, 1, 1]]),
  ]
}

/** A lower plate: rises behind the finished part and is gone before the last frame. */
function plate(name: LayerName, x: number, y: number, scale: number, fadeFrom: number, fadeTo: number): Layer {
  const settled = 0.8
  const mix = (at: number) => {
    const t = Math.min(1, at / settled)
    return t * t * (3 - 2 * t)
  }
  const steps = Array.from({ length: 21 }, (_, index) => index / 20)
  return layer(
    name,
    steps.map((at) => {
      const k = mix(at)
      const fade = Math.min(1, Math.max(0, (at - fadeFrom) / (fadeTo - fadeFrom)))
      return [at, x * k, y * k, 1 + (scale - 1) * k, 1 - fade]
    }),
  )
}

function looseScrew(name: LayerName, x: number, y: number): Layer {
  return layer(name, [[0, 0, 0, 1, 1], [0.4, x, y, 1, 0]])
}

export const assemblies = {
  hero: {
    width: 589,
    height: 793,
    layers: [
      plate('hero-base', -4, -215, 0.915, 0.6, 0.75),
      plate('hero-mid', -3, -90, 0.97, 0.65, 0.8),
      plate('hero-request', -5, 48, 0.99, 0.7, 0.85),
      looseScrew('hero-screw-2', 46, 20),
      looseScrew('hero-screw-3', 46, -36),
      looseScrew('hero-screw-4', -50, 20),
      looseScrew('hero-screw-5', -50, -36),
      looseScrew('hero-screw-6', -50, -86),
      ...lid('hero', 200),
      layer('hero-screw-1', [
        [0, 0, 0, 1, 1],
        [0.8, -118.5, 118, 1, 1],
        [0.9, -118.5, 182, 0.9, 1],
        [0.94, -118.5, 186, 0.9, 0],
      ]),
    ],
  },
  clients: {
    width: 689,
    height: 703,
    layers: [
      plate('clients-base', 0, -130, 1, 0.5, 0.7),
      plate('clients-plate', 0, -15, 1, 0.6, 0.85),
      ...lid('clients', 110),
    ],
  },
  works: {
    width: 733,
    height: 669,
    layers: [
      plate('works-base', 0, -150, 1, 0.5, 0.7),
      plate('works-plate', 0, -3, 1, 0.6, 0.85),
      ...lid('works', 140),
    ],
  },
  skills: {
    width: 677,
    height: 715,
    layers: [
      plate('skills-base', 0, -140, 1, 0.5, 0.7),
      plate('skills-plate', 0, -25, 1, 0.6, 0.85),
      ...lid('skills', 125),
    ],
  },
  contact: {
    width: 724,
    height: 667,
    layers: [
      layer('contact-envelope', [[0, 0, 0, 1, 1], [0.8, 0, 30, 1, 1]]),
      plate('contact-base', 18, -95, 0.88, 0.6, 0.75),
      plate('contact-plate', 13, -12, 0.92, 0.7, 0.85),
      ...lid('contact', 75),
    ],
  },
} satisfies Record<string, Assembly>
