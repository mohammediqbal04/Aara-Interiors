import { useEffect, useRef } from 'react'
import { gsap } from '../../animations/gsapSetup'

/** Understated magnetic interaction: the label leans toward the pointer. */
export default function MagneticButton({
  as = 'a',
  href,
  children,
  className = '',
  strength = 0.26,
  ...props
}) {
  const rootRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const root = rootRef.current
    const inner = innerRef.current
    if (!root || !inner) return

    const moveX = gsap.quickTo(inner, 'x', { duration: 0.7, ease: 'power3.out' })
    const moveY = gsap.quickTo(inner, 'y', { duration: 0.7, ease: 'power3.out' })

    const onMove = (event) => {
      const rect = root.getBoundingClientRect()
      moveX((event.clientX - rect.left - rect.width / 2) * strength)
      moveY((event.clientY - rect.top - rect.height / 2) * strength * 0.7)
    }
    const onLeave = () => {
      moveX(0)
      moveY(0)
    }

    root.addEventListener('mousemove', onMove)
    root.addEventListener('mouseleave', onLeave)

    return () => {
      root.removeEventListener('mousemove', onMove)
      root.removeEventListener('mouseleave', onLeave)
      gsap.killTweensOf(inner)
    }
  }, [strength])

  const Component = as
  const targetProps = href ? { href } : { type: 'button' }

  return (
    <Component
      ref={rootRef}
      className={`group relative inline-flex items-center gap-[1.1rem] text-[0.68rem] font-medium tracking-[0.24em] uppercase leading-none py-[1.1rem] isolate ${className}`}
      {...targetProps}
      {...props}
    >
      <span className="inline-flex items-center gap-[1.1rem] will-change-transform" ref={innerRef}>
        {children}
      </span>
      <span className="absolute left-0 right-0 bottom-0 h-px bg-current opacity-45 origin-left" aria-hidden="true">
        <span className="absolute inset-0 bg-current origin-right scale-x-0 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100 group-hover:origin-left" />
      </span>
    </Component>
  )
}
