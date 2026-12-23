import { useRef } from 'react'
import { Plus } from '../../assets/icons'
import { processSteps } from '../../data/content'
import {
  createProcessAnimations,
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import SectionHeading from '../common/SectionHeading'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function ProcessSection() {
  const rootRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createProcessAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="section-y" id="approach" ref={rootRef}>
      <div className="container-site">
        <div className="grid grid-cols-12 gap-8 mb-[clamp(4rem,8vw,8rem)] max-[900px]:block">
          <span className="eyebrow col-span-3 text-brown pt-[0.9rem] before:content-[''] before:block before:w-[1.8rem] before:h-px before:bg-current before:opacity-55 before:shrink-0 max-[900px]:mb-8" data-reveal>
            Our process
          </span>
          <div className="col-span-8 col-start-4">
            <SectionHeading lines={['From vision to reality.']} />
          </div>
        </div>

        <div className="border-t border-line">
          {processSteps.map((step) => (
            <article
              className="process-row group relative grid grid-cols-[minmax(90px,1fr)_minmax(180px,2.2fr)_minmax(0,2.6fr)_minmax(120px,1fr)] gap-[clamp(1.5rem,3vw,3.5rem)] items-center py-[clamp(2.2rem,4vw,3.6rem)] border-b border-line max-[1200px]:grid-cols-[minmax(70px,0.8fr)_minmax(160px,2fr)_minmax(0,2.4fr)] max-[900px]:grid-cols-[auto_1fr] max-[900px]:gap-x-6 max-[900px]:gap-y-4 max-[900px]:py-[2.2rem]"
              key={step.number}
            >
              <span className="process-row__num font-display text-[clamp(2.2rem,3.6vw,4.2rem)] leading-[0.9] font-light text-taupe transition-colors duration-[800ms] ease-[var(--ease-lux)] group-[.is-active]:text-brown max-[900px]:row-span-2">
                {step.number}
              </span>
              <h3 className="font-display text-[clamp(2rem,3.4vw,3.9rem)] leading-none font-light tracking-[-0.025em]">{step.title}</h3>
              <p className="max-w-[42ch] text-charcoal/65 text-[0.95rem] leading-[1.85] max-[900px]:col-start-2">{step.description}</p>
              <Plus
                className="process-row__icon justify-self-end text-brown opacity-50 transition-[transform,opacity] duration-[800ms] ease-[var(--ease-lux)] group-[.is-active]:opacity-100 group-[.is-active]:rotate-45 max-[1200px]:hidden"
                size={22}
                strokeWidth={1}
                aria-hidden="true"
              />
              <svg
                className="absolute left-0 -bottom-px w-full h-px overflow-visible"
                viewBox="0 0 100 1"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line x1="0" y1="0.5" x2="100" y2="0.5" pathLength="1" className="stroke-brown stroke-[1] [stroke-dasharray:1] [stroke-dashoffset:1] [vector-effect:non-scaling-stroke]" />
              </svg>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
