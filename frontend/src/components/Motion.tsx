import { useEffect } from 'react'
import clientsCenter from '../assets/art/motion/clients-center.webp'
import clientsLeft from '../assets/art/motion/clients-left.webp'
import clientsRight from '../assets/art/motion/clients-right.webp'
import contactFlap from '../assets/art/motion/contact-flap.webp'
import heroEdge from '../assets/art/motion/hero-edge.webp'
import skillsLeft from '../assets/art/motion/skills-bracket-left.webp'
import skillsRight from '../assets/art/motion/skills-bracket-right.webp'
import skillsSlash from '../assets/art/motion/skills-slash.webp'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function layer(section: string, name: string) {
  return document.querySelector<HTMLImageElement>(`#${section} .figure__layer[src*="${name}"]`)
}

function layersBox(section: string) {
  return document.querySelector<HTMLElement>(`#${section} .figure__layers`)
}

function stageOf(section: string) {
  return document.querySelector<HTMLElement>(`#${section} .figure__stage`)
}

function place(node: HTMLElement, source: HTMLImageElement) {
  node.style.left = source.style.left
  node.style.top = source.style.top
  node.style.width = source.style.width
  node.style.height = `${source.offsetHeight}px`
  node.style.transform = source.style.transform
}

function piece(src: string, className: string) {
  const wrap = document.createElement('div')
  wrap.className = `motion-piece ${className}`
  const img = document.createElement('img')
  img.src = src
  img.alt = ''
  wrap.append(img)
  return wrap
}

function hold(section: string, names: string[], hide: boolean) {
  for (const name of names) {
    const node = layer(section, name)
    if (!node) continue
    if (hide) node.dataset.held = 'hide'
    else delete node.dataset.held
    if (hide) node.style.opacity = '0'
  }
}

export function Motion() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let heroGlinted = false
    let clientsPlaying = false
    let skillsPlaying = false
    let worksTilted = false
    const seen = { clients: false, skills: false }

    const clearClients = () => {
      hold('clients', ['clients-top', 'clients-final'], false)
      layersBox('clients')?.querySelectorAll('.motion-clients').forEach((node) => node.remove())
      clientsPlaying = false
    }

    const clearSkills = () => {
      hold('skills', ['skills-top', 'skills-final'], false)
      layersBox('skills')?.querySelectorAll('.motion-skills').forEach((node) => node.remove())
      skillsPlaying = false
    }

    const clearWorks = () => {
      layersBox('works')?.classList.remove('is-tilted')
      worksTilted = false
    }

    const playHero = () => {
      const stage = stageOf('about')
      const source = layer('about', 'hero-final')
      const box = layersBox('about')
      if (!stage || !source || !box || stage.dataset.assembled !== '1' || heroGlinted) return
      heroGlinted = true
      const glint = document.createElement('div')
      glint.className = 'motion-piece motion-glint'
      glint.style.setProperty('--mask', `url("${heroEdge}")`)
      place(glint, source)
      box.append(glint)
      window.setTimeout(() => glint.remove(), 800)
    }

    const playClients = () => {
      const stage = stageOf('clients')
      const source = layer('clients', 'clients-final')
      const box = layersBox('clients')
      const section = document.getElementById('clients')
      if (!stage || !source || !box || !section || stage.dataset.assembled !== '1' || clientsPlaying) return
      const rect = section.getBoundingClientRect()
      const visible = rect.top < window.innerHeight * 0.72 && rect.bottom > window.innerHeight * 0.28
      if (!visible) {
        seen.clients = false
        return
      }
      if (seen.clients) return
      seen.clients = true
      clientsPlaying = true
      hold('clients', ['clients-top', 'clients-final'], true)
      const parts = [
        piece(clientsLeft, 'motion-clients motion-lift'),
        piece(clientsCenter, 'motion-clients motion-lift'),
        piece(clientsRight, 'motion-clients motion-lift'),
      ]
      parts.forEach((part, index) => {
        place(part, source)
        const img = part.querySelector('img')
        if (img) img.style.animationDelay = `${index * 140}ms`
        box.append(part)
      })
      window.setTimeout(() => {
        if (!clientsPlaying) return
        clearClients()
      }, 860)
    }

    const playWorks = () => {
      const stage = stageOf('works')
      const box = layersBox('works')
      if (!stage || !box) return
      if (stage.dataset.assembled !== '1') {
        clearWorks()
        return
      }
      if (worksTilted) return
      worksTilted = true
      box.classList.add('is-tilted')
    }

    const playSkills = () => {
      const stage = stageOf('skills')
      const source = layer('skills', 'skills-final')
      const box = layersBox('skills')
      const section = document.getElementById('skills')
      if (!stage || !source || !box || !section || stage.dataset.assembled !== '1' || skillsPlaying) return
      const rect = section.getBoundingClientRect()
      const visible = rect.top < window.innerHeight * 0.72 && rect.bottom > window.innerHeight * 0.28
      if (!visible) {
        seen.skills = false
        return
      }
      if (seen.skills) return
      seen.skills = true
      skillsPlaying = true
      hold('skills', ['skills-top', 'skills-final'], true)
      const left = piece(skillsLeft, 'motion-skills motion-spread-left')
      const slash = piece(skillsSlash, 'motion-skills')
      const right = piece(skillsRight, 'motion-skills motion-spread-right')
      for (const part of [left, slash, right]) {
        place(part, source)
        box.append(part)
      }
      window.setTimeout(() => {
        if (!skillsPlaying) return
        clearSkills()
      }, 640)
    }

    const sync = () => {
      if (reduceMotion()) {
        clearClients()
        clearSkills()
        clearWorks()
        document.querySelectorAll('.motion-piece').forEach((node) => node.remove())
        return
      }
      playHero()
      playClients()
      playWorks()
      playSkills()
      const flap = document.querySelector<HTMLElement>('#contact .motion-flap')
      const envelope = layer('contact', 'contact-envelope')
      if (flap && envelope) place(flap, envelope)
    }

    const flapGlint = () => {
      if (reduceMotion()) return
      const stage = stageOf('contact')
      const envelope = layer('contact', 'contact-envelope')
      const box = layersBox('contact')
      if (!stage || !envelope || !box) return
      box.querySelector('.motion-flap')?.remove()
      const glint = document.createElement('div')
      glint.className = 'motion-piece motion-glint motion-flap'
      glint.style.setProperty('--mask', `url("${contactFlap}")`)
      place(glint, envelope)
      box.append(glint)
      window.setTimeout(() => glint.remove(), 780)
    }

    const email = document.querySelector<HTMLElement>('#contact a[href^="mailto:"]')
    const onEmail = () => flapGlint()
    email?.addEventListener('pointerenter', onEmail)
    email?.addEventListener('focus', onEmail)
    email?.addEventListener('pointerdown', onEmail)

    let frame = 0
    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        sync()
      })
    }

    const observer = new MutationObserver(schedule)
    document.querySelectorAll('.figure__stage').forEach((stage) => {
      observer.observe(stage, { attributes: true, attributeFilter: ['data-assembled'] })
    })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    schedule()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      email?.removeEventListener('pointerenter', onEmail)
      email?.removeEventListener('focus', onEmail)
      email?.removeEventListener('pointerdown', onEmail)
      if (frame) cancelAnimationFrame(frame)
      clearClients()
      clearSkills()
      clearWorks()
      document.querySelectorAll('.motion-piece').forEach((node) => node.remove())
    }
  }, [])

  return null
}
