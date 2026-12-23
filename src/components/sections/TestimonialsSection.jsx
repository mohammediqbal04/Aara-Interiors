import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from '../../assets/icons'
import { testimonials } from '../../data/content'
import { gsap } from '../../animations/gsapSetup'
import {
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import SectionHeading from '../common/SectionHeading'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function TestimonialsSection() {
  const rootRef = useRef(null)
  const itemsRef = useRef([])
  const [active, setActive] = useState(0)
  const total = testimonials.length

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % total)
    }, 6500)
    return () => window.clearInterval(interval)
  }, [total])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    itemsRef.current.forEach((el, index) => {
      if (!el) return
      gsap.killTweensOf(el)
      if (reduce) {
        gsap.set(el, { autoAlpha: index === active ? 1 : 0, y: 0 })
        return
      }
      if (index === active) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.95, ease: 'power3.out' },
        )
      } else {
        gsap.to(el, { autoAlpha: 0, y: -16, duration: 0.5, ease: 'power2.in' })
      }
    })
  }, [active])

  const change = (direction) =>
    setActive((current) => (current + direction + total) % total)

  return (
    <section className="section-y bg-[#eae5db]" ref={rootRef}>
      <div className="container-site">
        <div className="flex items-end justify-between gap-12 mb-[clamp(3rem,6vw,6rem)] max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-6">
          <SectionHeading
            eyebrow="Words from our clients"
            lines={['A space that', 'feels like us.']}
          />
        </div>

        <div className="relative min-h-[clamp(20rem,38vw,30rem)] border-t border-line pt-[clamp(2.5rem,5vw,5rem)]" aria-live="polite">
          {testimonials.map((testimonial, index) => (
            <figure
              className={`absolute inset-x-0 top-[clamp(2.5rem,5vw,5rem)] grid grid-cols-[minmax(0,1fr)_minmax(200px,24%)] gap-[clamp(2rem,6vw,7rem)] items-end ${index === active ? 'opacity-100 visible' : 'opacity-0 invisible'} max-[900px]:grid-cols-1 max-[900px]:gap-8`}
              key={testimonial.name}
              ref={(node) => {
                itemsRef.current[index] = node
              }}
            >
              <blockquote className="font-display text-[clamp(2rem,4.4vw,5rem)] leading-[1.08] font-light tracking-[-0.025em] max-w-[18ch] before:content-['“'] before:text-taupe before:mr-[0.08em] after:content-['”'] after:text-taupe">
                {testimonial.quote}
              </blockquote>
              <figcaption className="pb-2">
                <strong className="block text-[0.78rem] font-medium tracking-[0.16em] uppercase">{testimonial.name}</strong>
                <span className="block mt-[0.6rem] text-[0.78rem] leading-[1.7] text-charcoal/55">{testimonial.project}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex items-center justify-between gap-8 mt-[clamp(2rem,4vw,3.5rem)] pt-6 border-t border-line">
          <div className="flex items-center gap-[0.65rem]">
            {testimonials.map((testimonial, index) => (
              <button
                type="button"
                key={testimonial.name}
                className={`h-px w-7 transition-[background-color,height] duration-500 ${index === active ? 'bg-charcoal h-[2px]' : 'bg-charcoal/25'}`}
                onClick={() => setActive(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === active}
              />
            ))}
          </div>
          <div className="flex gap-[0.8rem]">
            <button
              type="button"
              className="grid place-items-center w-[46px] h-[46px] border border-line rounded-full transition-[background-color,color,border-color] duration-500 ease-[var(--ease-lux)] hover:bg-charcoal hover:border-charcoal hover:text-ivory"
              onClick={() => change(-1)}
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={16} strokeWidth={1.4} />
            </button>
            <button
              type="button"
              className="grid place-items-center w-[46px] h-[46px] border border-line rounded-full transition-[background-color,color,border-color] duration-500 ease-[var(--ease-lux)] hover:bg-charcoal hover:border-charcoal hover:text-ivory"
              onClick={() => change(1)}
              aria-label="Next testimonial"
            >
              <ArrowRight size={16} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
