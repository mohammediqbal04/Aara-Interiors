import { gsap } from './gsapSetup'

/**
 * Pinned horizontal gallery. Pinning is limited to fine-pointer/desktop
 * viewports; touch devices keep a native, snap-scrolling row (see index.css).
 */
export function createHorizontalScroll({ section, pin, track, progress }) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const mm = gsap.matchMedia()

  mm.add('(min-width: 901px)', () => {
    const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance() + window.innerHeight * 0.35}`,
        pin,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
    tl.to(progress, { scaleX: 1, ease: 'none' }, 0)

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
      gsap.set(track, { clearProps: 'transform' })
      gsap.set(progress, { clearProps: 'transform' })
    }
  })

  return () => mm.revert()
}
