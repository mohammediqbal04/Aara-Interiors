import { gsap, SplitText } from './gsapSetup'

/**
 * The opening choreography: camera push-in, masked type reveal, then the
 * supporting details. A separate scrub tween gives the image gentle parallax.
 */
export function createHeroAnimation({ root, media, image, title, topline, support, actions, navItems }) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const split = new SplitText(title, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
  })

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(
    image,
    { scale: 1.16 },
    { scale: 1, duration: 2.1, ease: 'power2.out' },
    0,
  )
    .fromTo(
      navItems,
      { autoAlpha: 0, y: -20 },
      { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07 },
      0.2,
    )
    .fromTo(title, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.32)
    .fromTo(
      split.lines,
      { yPercent: 115, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.5, stagger: 0.12, ease: 'power4.out' },
      0.38,
    )
    .fromTo(
      topline,
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.9 },
      0.85,
    )
    .fromTo(
      support,
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 1.1 },
      1,
    )
    .fromTo(
      actions,
      { autoAlpha: 0, y: 26 },
      { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.12 },
      1.12,
    )

  gsap.to(media, {
    yPercent: 14,
    ease: 'none',
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })

  return () => split.revert()
}
