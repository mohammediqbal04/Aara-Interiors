import { useEffect, useRef } from 'react'
import { gsap } from '../../animations/gsapSetup'

/** A two-part cursor that picks up a short label over interactive imagery. */
export default function CustomCursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const ring = ringRef.current
    const dot = dotRef.current
    const label = labelRef.current
    if (!ring || !dot || !label) return

    gsap.set([ring, dot], { autoAlpha: 0 })

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2.out' })

    let visible = false
    const onMove = (event) => {
      ringX(event.clientX)
      ringY(event.clientY)
      dotX(event.clientX)
      dotY(event.clientY)
      if (!visible) {
        visible = true
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.4 })
      }
    }

    const interacting = (event) =>
      event.target instanceof Element ? event.target.closest('[data-cursor]') : null

    const onOver = (event) => {
      const target = interacting(event)
      if (!target) return
      label.textContent = target.getAttribute('data-cursor') || ''
      gsap.to(ring, { scale: 2.35, duration: 0.5, ease: 'power3.out' })
      gsap.to(dot, { scale: 0, duration: 0.3 })
      gsap.to(label, { opacity: 1, duration: 0.35 })
    }

    const onOut = (event) => {
      const target = interacting(event)
      if (!target || target.contains(event.relatedTarget)) return
      gsap.to(ring, { scale: 1, duration: 0.5, ease: 'power3.out' })
      gsap.to(dot, { scale: 1, duration: 0.3 })
      gsap.to(label, { opacity: 0, duration: 0.25 })
    }

    const onLeaveWindow = () => gsap.to([ring, dot], { autoAlpha: 0, duration: 0.3 })

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    document.addEventListener('mouseleave', onLeaveWindow)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('mouseleave', onLeaveWindow)
      gsap.killTweensOf([ring, dot, label])
    }
  }, [])

  return (
    <div className="cursor-root fixed top-0 left-0 z-[200] pointer-events-none mix-blend-difference" aria-hidden="true">
      <span
        className="absolute top-0 left-0 w-[42px] h-[42px] -mt-[21px] -ml-[21px] border border-softwhite/90 rounded-full grid place-items-center will-change-transform"
        ref={ringRef}
      >
        <span className="text-[0.5rem] font-semibold tracking-[0.16em] uppercase text-softwhite opacity-0 whitespace-nowrap" ref={labelRef} />
      </span>
      <span className="absolute top-0 left-0 w-1 h-1 -mt-0.5 -ml-0.5 rounded-full bg-softwhite will-change-transform" ref={dotRef} />
    </div>
  )
}
