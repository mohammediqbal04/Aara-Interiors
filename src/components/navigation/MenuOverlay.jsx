import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from '../../animations/gsapSetup'

export default function MenuOverlay({ open, links, onNavigate }) {
  const rootRef = useRef(null)
  const overlayRef = useRef(null)
  const linksRef = useRef([])
  const footRef = useRef(null)
  const timelineRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => gsap.set(overlayRef.current, { visibility: 'hidden' }),
      })

      tl.set(overlayRef.current, { visibility: 'visible' })
        .fromTo(
          overlayRef.current,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.95, ease: 'power4.inOut' },
        )
        .fromTo(
          linksRef.current,
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.075, ease: 'power4.out' },
          '-=0.55',
        )
        .fromTo(
          footRef.current,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.5',
        )

      timelineRef.current = tl
    }, rootRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const tl = timelineRef.current
    if (!tl) return
    if (open) tl.play()
    else tl.reverse()
  }, [open])

  return (
    <div
      className="fixed inset-0 z-[95] bg-charcoal text-ivory flex flex-col justify-center px-(--gutter) pt-28 pb-16 [clip-path:inset(0_0_100%_0)] invisible"
      ref={overlayRef}
      aria-hidden={!open}
    >
      <div className="w-full max-w-[1800px] mx-auto" ref={rootRef}>
        <ul className="flex flex-col gap-[clamp(0.2rem,1vw,0.8rem)]">
          {links.map((link, index) => (
            <li className="overflow-hidden" key={link.target}>
              <button
                type="button"
                className="group flex items-baseline gap-[clamp(1rem,3vw,3rem)] font-display text-[clamp(3rem,8vw,8.5rem)] leading-[1.05] font-light tracking-[-0.03em] text-left transition-[color,opacity] duration-500 ease-[var(--ease-lux)] hover:text-taupe"
                ref={(node) => {
                  linksRef.current[index] = node
                }}
                onClick={() => onNavigate(link.target)}
                tabIndex={open ? 0 : -1}
              >
                <span className="font-sans text-[0.6rem] tracking-[0.24em] font-medium opacity-55">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <div
          className="flex flex-wrap justify-between gap-8 mt-[clamp(3rem,7vw,7rem)] text-[0.7rem] tracking-[0.16em] uppercase opacity-65"
          ref={footRef}
        >
          <span>Mumbai / New Delhi / Bengaluru</span>
          <a href="mailto:studio@aara.design" className="hover:opacity-100 transition-opacity">studio@aara.design</a>
          <span>Interior Architecture &amp; Design</span>
        </div>
      </div>
    </div>
  )
}
