import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePerformanceTier } from './usePerformanceTier.js'

gsap.registerPlugin(ScrollTrigger)

// Scoped to the post-entry home route. Never intercept scroll or hide content.
export function useHomeParallax(rootRef) {
  const tier = usePerformanceTier()

  useEffect(() => {
    const root = rootRef.current
    if (!root || tier === 'reduced') return
    const media = gsap.matchMedia()
    media.add('(min-width: 821px) and (prefers-reduced-motion: no-preference)', () => {
      const scene = root.querySelector('.cw-scene')
      if (!scene) return
      const amount = tier === 'high' ? 1 : 0.55
      const layers = [
        ['background', 9],
        ['middle', -6],
        ['foreground', -4],
      ]
      layers.forEach(([name, distance]) => {
        const target = scene.querySelector(`[data-cw-depth="${name}"]`)
        if (!target) return
        gsap.to(target, {
          yPercent: distance * amount,
          ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: 0.65 },
        })
      })
      root.querySelectorAll('.cw-service-visual').forEach(frame => {
        const img = frame.querySelector('[data-cw-parallax-image]')
        if (!img) return
        gsap.fromTo(img, { yPercent: -4 * amount }, {
          yPercent: 4 * amount, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        })
      })
    }, root)
    return () => media.revert()
  }, [rootRef, tier])
}
