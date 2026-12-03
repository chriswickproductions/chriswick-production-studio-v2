import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// One instance per mounted route. Native scroll remains available for touch and reduced motion.
export function usePageMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false,
        prevent: node => node instanceof Element && !!node.closest('dialog, .nav-menu-results, [data-native-scroll]') })
      const tick = time => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      document.documentElement.classList.add('cw-smooth-scroll')
      const sync = () => document.querySelector('dialog[open]') ? lenis.stop() : lenis.start()
      const observer = new MutationObserver(sync)
      observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
      sync()
      return () => {
        observer.disconnect()
        gsap.ticker.remove(tick)
        lenis.destroy()
        document.documentElement.classList.remove('cw-smooth-scroll')
      }
    })
    return () => mm.revert()
  }, [])
}
export function useScrollReveal(scope, contentKey) {
  useEffect(() => {
    if (!scope.current) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      scope.current.querySelectorAll('[data-scroll-reveal]').forEach(node => {
        if (node.getBoundingClientRect().top <= window.innerHeight) return
        gsap.from(node, { y: 16, opacity: .92, duration: .55, ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 98%', once: true } })
      })
    }, scope.current)
    ScrollTrigger.refresh()
    return () => mm.revert()
  }, [scope, contentKey])
}
