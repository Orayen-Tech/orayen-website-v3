import { useEffect, useRef } from 'react'

const colors = ['#8be9ff', '#a78bfa', '#f6d889']

export default function CursorDust() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const container = containerRef.current
    if (!container) return undefined

    let lastParticleAt = 0

    function addParticle(event) {
      if (event.pointerType === 'touch') return

      const now = performance.now()
      if (now - lastParticleAt < 26) return
      lastParticleAt = now

      const particle = document.createElement('span')
      const sparkle = Math.random() > 0.76
      const color = colors[Math.floor(Math.random() * colors.length)]

      particle.className = `cursor-dust-particle${sparkle ? ' cursor-dust-sparkle' : ''}`
      particle.style.left = `${event.clientX + (Math.random() - 0.5) * 12}px`
      particle.style.top = `${event.clientY + (Math.random() - 0.5) * 12}px`
      particle.style.setProperty('--dust-color', color)
      particle.style.setProperty('--dust-size', `${sparkle ? 4 : 2 + Math.random() * 3}px`)
      particle.style.setProperty('--dust-x', `${(Math.random() - 0.5) * 34}px`)
      particle.style.setProperty('--dust-y', `${-14 - Math.random() * 28}px`)
      particle.style.setProperty('--dust-duration', `${700 + Math.random() * 450}ms`)

      particle.addEventListener('animationend', () => particle.remove(), { once: true })
      container.appendChild(particle)
    }

    window.addEventListener('pointermove', addParticle, { passive: true })
    return () => {
      window.removeEventListener('pointermove', addParticle)
      container.replaceChildren()
    }
  }, [])

  return <div className="cursor-dust" ref={containerRef} aria-hidden="true" />
}
