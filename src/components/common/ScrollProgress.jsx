import { useRef } from 'react'
import { gsap, ScrollTrigger } from '../../animations/gsapSetup'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useGSAPAnimation(() => {
    gsap.set(barRef.current, { scaleX: 0 })
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(barRef.current, { scaleX: self.progress }),
    })
  }, [])

  return (
    <div className="fixed inset-x-0 top-0 h-[2px] z-[120] pointer-events-none" aria-hidden="true">
      <span className="block w-full h-full bg-brown origin-left scale-x-0" ref={barRef} />
    </div>
  )
}
