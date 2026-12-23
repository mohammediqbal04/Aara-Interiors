import { gsap, ScrollTrigger, SplitText } from './gsapSetup'

let refreshTimer
export function refreshScrollTriggers(delay = 140) {
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), delay)
}

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Generic upward content reveal, used on metadata, paragraphs and captions. */
export function createRevealAnimations(scope) {
  if (reducedMotion()) return
  gsap.utils.toArray('[data-reveal]', scope).forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 38 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 94%', once: true },
      },
    )
  })
}

/** Editorial image reveal: a moving clip mask plus a subtle counter-scale. */
export function createClipAnimations(scope) {
  if (reducedMotion()) return
  gsap.utils.toArray('[data-clip]', scope).forEach((figure) => {
    const image = figure.querySelector('img')
    gsap.fromTo(
      figure,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: figure, start: 'top 88%', once: true },
      },
    )
    if (image) {
      gsap.fromTo(
        image,
        { scale: 1.14 },
        {
          scale: 1,
          duration: 1.8,
          ease: 'power2.out',
          // Let CSS hover transforms take over again on gallery cards.
          onComplete: () => {
            if (!image.hasAttribute('data-parallax')) {
              gsap.set(image, { clearProps: 'transform' })
            }
          },
          scrollTrigger: { trigger: figure, start: 'top 88%', once: true },
        },
      )
    }
  })
}

/** Masked line-by-line heading reveal with font-aware re-splitting. */
export function createSplitHeadings(scope) {
  if (reducedMotion()) return () => {}

  const splits = gsap.utils.toArray('[data-split]', scope).map((el) => {
    return new SplitText(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (self) => {
        gsap.set(el, { autoAlpha: 1 })
        return gsap.fromTo(
          self.lines,
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.25,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      },
    })
  })

  return () => splits.forEach((split) => split.revert())
}

/** Slow, scrubbed drift for images marked with data-parallax. */
export function createParallaxAnimations(scope) {
  if (reducedMotion()) return
  gsap.utils.toArray('[data-parallax]', scope).forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  })
}

/**
 * Pinned, three-chapter design story. Each step wipes one full-bleed image
 * away while revealing the next, swapping copy and advancing the indicator.
 */
export function createStoryAnimation({ section, pin, media, concepts, progressFill, steps }) {
  if (reducedMotion()) return () => {}

  const mm = gsap.matchMedia()

  mm.add('(min-width: 901px)', () => {
    gsap.set(media, { clipPath: 'inset(0 0 100% 0)' })
    gsap.set(media[0], { clipPath: 'inset(0 0 0% 0)' })
    gsap.set(concepts, { autoAlpha: 0, y: 34 })
    gsap.set(concepts[0], { autoAlpha: 1, y: 0 })
    gsap.set(progressFill, { scaleX: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3}`,
        pin,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const active = Math.min(
            concepts.length - 1,
            Math.floor(self.progress * concepts.length),
          )
          steps.forEach((step, index) => step.classList.toggle('is-active', index === active))
        },
      },
    })

    for (let i = 0; i < concepts.length - 1; i += 1) {
      tl.to(
        media[i],
        { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power2.inOut' },
        i,
      )
        .fromTo(
          media[i + 1],
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power2.inOut' },
          i,
        )
        .to(
          concepts[i],
          { autoAlpha: 0, y: -26, duration: 0.42, ease: 'power2.in' },
          i,
        )
        .fromTo(
          concepts[i + 1],
          { autoAlpha: 0, y: 34 },
          { autoAlpha: 1, y: 0, duration: 0.58, ease: 'power2.out' },
          i + 0.4,
        )
        .to(
          progressFill,
          {
            scaleX: (i + 1) / (concepts.length - 1),
            duration: 1,
            ease: 'none',
          },
          i,
        )
    }

    tl.to(media, { yPercent: -6, duration: concepts.length - 1, ease: 'none' }, 0)

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  })

  return () => mm.revert()
}

/** Process rows: staggered copy, SVG line drawing and active-step switching. */
export function createProcessAnimations(scope) {
  if (reducedMotion()) return
  const rows = gsap.utils.toArray('.process-row', scope)

  rows.forEach((row) => {
    const line = row.querySelector('.process-row__line line')
    if (line) {
      gsap.fromTo(
        line,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: row, start: 'top 84%', once: true },
        },
      )
    }

    gsap.fromTo(
      row.querySelectorAll('.process-row__num, .process-row__title, .process-row__desc, .process-row__icon'),
      { autoAlpha: 0, y: 34 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 88%', once: true },
      },
    )

    ScrollTrigger.create({
      trigger: row,
      start: 'top 62%',
      end: 'bottom 42%',
      onToggle: (self) => row.classList.toggle('is-active', self.isActive),
    })
  })
}

/** Scrubbed scale + drift on the full-bleed cinematic photograph. */
export function createCinematicImageAnimation({ root, image }) {
  if (reducedMotion()) return
  gsap.fromTo(
    image,
    { scale: 1.18, yPercent: -3 },
    {
      scale: 1,
      yPercent: 3,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    },
  )
}
