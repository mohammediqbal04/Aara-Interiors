import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../animations/gsapSetup'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'
import { navLinks } from '../../data/content'
import MenuOverlay from './MenuOverlay'

const menuLinks = [{ label: 'Home', target: '#top' }, ...navLinks]

export default function Navigation() {
  const rootRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollTo, stop, start } = useLenis()

  useGSAPAnimation(() => {
    const items = rootRef.current?.querySelectorAll('[data-nav-item]')
    if (items?.length) {
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: -18 },
        { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07, delay: 0.15 },
      )
    }

    let last = false
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const next = self.scroll() > 60
        if (next !== last) {
          last = next
          setScrolled(next)
        }
      },
    })
  }, [], rootRef)

  useEffect(() => {
    if (open) stop()
    else start()
  }, [open, stop, start])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navigate = useCallback(
    (target) => {
      setOpen(false)
      start()
      requestAnimationFrame(() => scrollTo(target, { duration: 1.5 }))
    },
    [scrollTo, start],
  )

  const handleAnchor = (event, target) => {
    event.preventDefault()
    navigate(target)
  }

  const headerTone = open
    ? 'text-softwhite bg-transparent border-b-transparent backdrop-blur-0'
    : scrolled
      ? 'text-charcoal bg-ivory/90 backdrop-blur-[14px] border-b border-line'
      : 'text-softwhite bg-transparent border-b border-transparent'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] grid grid-cols-[1fr_auto_1fr] items-center px-(--gutter) py-[clamp(1.2rem,2.4vw,2.2rem)] transition-[color,background-color,border-color] duration-[600ms] ease-[var(--ease-lux)] max-[1200px]:grid-cols-[1fr_auto] ${headerTone}`}
        ref={rootRef}
      >
        <a
          data-nav-item
          className="inline-flex flex-col items-start gap-[0.12rem] justify-self-start"
          href="#top"
          onClick={(event) => handleAnchor(event, '#top')}
          aria-label="AARA — back to top"
        >
          <span className="font-display text-[1.65rem] leading-[0.8] tracking-[0.24em] font-normal">AARA</span>
          <span className="text-[0.5rem] font-medium tracking-[0.3em] uppercase opacity-70">Interior Architecture</span>
        </a>

        <nav className="flex items-center gap-[clamp(1.5rem,2.6vw,3rem)] max-[1200px]:hidden" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              data-nav-item
              key={link.target}
              className="group relative text-[0.68rem] font-medium tracking-[0.2em] uppercase py-[0.4rem]"
              href={link.target}
              onClick={(event) => handleAnchor(event, link.target)}
            >
              {link.label}
              <span className="absolute left-0 bottom-0 w-full h-px bg-current origin-right scale-x-0 transition-transform duration-[600ms] ease-[var(--ease-lux)] group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <a
          data-nav-item
          className="group justify-self-end inline-flex items-center gap-[0.7rem] text-[0.65rem] font-medium tracking-[0.2em] uppercase max-[1200px]:hidden"
          href="#contact"
          onClick={(event) => handleAnchor(event, '#contact')}
        >
          Let&apos;s talk
          <span className="w-[6px] h-[6px] border border-current rounded-full transition-[background-color] duration-500 ease-[var(--ease-lux)] group-hover:bg-current" aria-hidden="true" />
        </a>

        <button
          data-nav-item
          type="button"
          className="hidden max-[1200px]:inline-flex justify-self-end items-center justify-center w-[46px] h-[46px] ml-auto"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className="flex flex-col gap-[5px] w-[26px]" aria-hidden="true">
            <span className={`block h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-lux)] ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
            <span className={`block h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-lux)] ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
          </span>
        </button>
      </header>

      <div id="site-menu">
        <MenuOverlay open={open} links={menuLinks} onNavigate={navigate} />
      </div>
    </>
  )
}
