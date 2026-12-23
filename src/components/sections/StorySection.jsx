import { useRef } from 'react'
import { concepts } from '../../data/content'
import {
  createRevealAnimations,
  createStoryAnimation,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function StorySection() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const progressRef = useRef(null)
  const mediaRefs = useRef([])
  const conceptRefs = useRef([])
  const stepRefs = useRef([])

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createStoryAnimation({
        section: scope,
        pin: pinRef.current,
        media: mediaRefs.current,
        concepts: conceptRefs.current,
        progressFill: progressRef.current,
        steps: stepRefs.current,
      })
    },
    [],
    rootRef,
  )

  return (
    <section className="relative bg-charcoal text-softwhite" ref={rootRef}>
      <div className="relative h-svh min-h-[620px] overflow-hidden max-[900px]:hidden" ref={pinRef}>
        <div className="absolute inset-0" aria-hidden="true">
          {concepts.map((concept, index) => (
            <div
              className="story-media-item absolute inset-0 overflow-hidden [clip-path:inset(0_0_100%_0)] will-change-[clip-path] first:[clip-path:inset(0_0_0%_0)]"
              key={concept.number}
              ref={(node) => {
                mediaRefs.current[index] = node
              }}
            >
              <img
                className="w-full h-[112%] object-cover object-center will-change-transform"
                src={concept.image}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                onLoad={refreshScrollTriggers}
              />
            </div>
          ))}
        </div>
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(90deg, rgba(18,17,15,0.75) 0%, rgba(18,17,15,0.3) 60%, rgba(18,17,15,0.18) 100%), linear-gradient(0deg, rgba(18,17,15,0.72) 0%, transparent 45%)',
          }}
        />

        <div className="absolute inset-0 z-[3] flex flex-col justify-between pt-[clamp(6rem,10vh,9rem)] px-(--gutter) pb-[clamp(3rem,7vh,6rem)] pointer-events-none">
          <div className="flex justify-between items-start gap-8 text-[0.62rem] font-medium tracking-[0.28em] uppercase">
            <span>Design stories</span>
            <span className="font-display text-[1.1rem] tracking-[0.08em] normal-case">01 — 03</span>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_minmax(220px,26%)] gap-[clamp(2rem,6vw,6rem)] items-end max-[560px]:grid-cols-1">
            <div className="relative min-h-[clamp(11rem,25vh,18rem)]">
              {concepts.map((concept, index) => (
                <article
                  className="absolute inset-0 flex flex-col justify-end gap-[1.4rem] will-change-[transform,opacity]"
                  key={concept.number}
                  ref={(node) => {
                    conceptRefs.current[index] = node
                  }}
                >
                  <span className="flex items-center gap-4 text-[0.62rem] font-medium tracking-[0.26em] uppercase text-taupe">
                    <i className="w-10 h-px bg-current not-italic" aria-hidden="true" />
                    Concept {concept.number}
                  </span>
                  <h3 className="font-display text-[clamp(3rem,6.6vw,7.5rem)] font-light leading-[0.95] tracking-[-0.035em] max-w-[14ch] max-[560px]:text-[clamp(2.5rem,11vw,4rem)]">
                    {concept.title}
                  </h3>
                  <p className="max-w-[44ch] text-[clamp(0.9rem,1.05vw,1.05rem)] leading-[1.8] text-softwhite/75">
                    {concept.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="pb-[0.6rem] max-[560px]:hidden">
              <div className="relative h-px w-full bg-softwhite/25 mb-[1.4rem]">
                <span
                  className="absolute inset-0 bg-softwhite origin-left scale-x-0"
                  ref={progressRef}
                  aria-hidden="true"
                />
              </div>
              <div className="flex justify-between gap-4 text-[0.6rem] tracking-[0.18em] uppercase text-softwhite/45">
                {concepts.map((concept, index) => (
                  <span
                    key={concept.number}
                    className={`transition-colors duration-500 ${index === 0 ? 'is-active text-softwhite' : ''} [&.is-active]:text-softwhite`}
                    ref={(node) => {
                      stepRefs.current[index] = node
                    }}
                  >
                    {concept.number} — {concept.title.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden max-[900px]:block">
        {concepts.map((concept) => (
          <article className="relative h-[78svh] min-h-[480px] overflow-hidden mt-px first:mt-0" key={concept.number}>
            <img className="w-full h-full object-cover" src={concept.image} alt={concept.title} loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(18,17,15,0.85)] to-transparent to-65%" />
            <div className="absolute inset-x-(--gutter) bottom-12 z-[2] flex flex-col gap-4">
              <span className="flex items-center gap-4 text-[0.62rem] font-medium tracking-[0.26em] uppercase text-taupe">
                <i className="w-10 h-px bg-current not-italic" aria-hidden="true" />
                Concept {concept.number}
              </span>
              <h3 className="display-md">{concept.title}</h3>
              <p className="body-copy text-softwhite/75" data-reveal>
                {concept.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
