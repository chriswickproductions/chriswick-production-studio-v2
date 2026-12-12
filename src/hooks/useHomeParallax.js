import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePerformanceTier } from './usePerformanceTier.js'

gsap.registerPlugin(ScrollTrigger)

// Native scrolling remains in control; only decorative layers move independently.
export function useHomeParallax(rootRef) {
  const tier = usePerformanceTier()

  useEffect(() => {
    const root = rootRef.current
    if (!root || tier === 'reduced') return
    const media = gsap.matchMedia()
    media.add({
      desktop: '(min-width: 821px)',
      mobile: '(max-width: 820px)',
      motion: '(prefers-reduced-motion: no-preference)',
    }, context => {
      const { desktop, motion } = context.conditions
      if (!motion) return
      const scene = root.querySelector('.cw-scene')
      if (!scene) return
      const amount = desktop ? (tier === 'high' ? 1 : 0.8) : 0.38
      const layers = [
        ['background', 20],
        ['middle', -14],
        ['foreground', 17],
        ['copy', -6],
      ]
      layers.forEach(([name, distance]) => {
        const target = scene.querySelector(`[data-cw-depth="${name}"]`)
        if (!target || (!desktop && name === 'copy')) return
        gsap.to(target, {
          yPercent: distance * amount,
          ...(name === 'foreground' ? { scale: 1 + 0.045 * amount } : {}),
          ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: 0.45, invalidateOnRefresh: true },
        })
      })
      const reveal = root.querySelector('.cw-art-reveal')
      if (reveal) {
        gsap.fromTo(reveal.firstElementChild, { scale: 1.22, backgroundPosition: '50% 35%' }, {
          scale: 1, backgroundPosition: '50% 58%', ease: 'none',
          scrollTrigger: { trigger: reveal, start: 'top bottom', end: 'center center', scrub: 0.35 },
        })
      }
      if (desktop) {
        root.querySelectorAll('.cw-service-visual').forEach(frame => {
          const img = frame.querySelector('[data-cw-parallax-image]')
          if (!img) return
          gsap.fromTo(img, { yPercent: -4 * amount }, {
            yPercent: 4 * amount, ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          })
        })
      }
    }, root)
    return () => media.revert()
  }, [rootRef, tier])
}
