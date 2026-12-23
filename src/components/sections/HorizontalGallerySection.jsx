import { useRef } from 'react'
import { galleryDetails } from '../../data/content'
import { createHorizontalScroll } from '../../animations/horizontalScroll'
import {
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function HorizontalGallerySection() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      createHorizontalScroll({
        section: scope,
        pin: pinRef.current,
        track: trackRef.current,
        progress: progressRef.current,
      })
      createRevealAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="relative bg-[#e9e3d8]" id="gallery" ref={rootRef}>
      <div
        className="relative h-svh min-h-[640px] flex flex-col justify-center overflow-hidden max-[900px]:h-auto max-[900px]:min-h-0 max-[900px]:pb-8"
        ref={pinRef}
      >
        <div className="flex items-end justify-between gap-8 pt-[clamp(6rem,11vh,8rem)] px-(--gutter) pb-[clamp(2rem,4vh,3.5rem)] max-[900px]:items-start">
          <div>
            <span className="eyebrow text-brown mb-[1.2rem] before:content-[''] before:block before:w-[1.8rem] before:h-px before:bg-current before:opacity-55 before:shrink-0" data-reveal>
              The details
            </span>
            <h2 className="display-lg text-balance" data-split>
              Crafted with intention.
            </h2>
          </div>
          <p className="max-w-[28ch] text-[0.8rem] leading-[1.75] text-charcoal/60 text-right max-[900px]:hidden">
            A closer look at the textures, spaces and small decisions that give
            a home its character.
          </p>
        </div>

        <div className="w-full overflow-hidden max-[900px]:overflow-x-auto max-[900px]:[scroll-snap-type:x_mandatory] max-[900px]:[scrollbar-width:none] max-[900px]:[-webkit-overflow-scrolling:touch] max-[900px]:pb-4 [&::-webkit-scrollbar]:hidden">
          <div
            className="flex items-start gap-[clamp(1.25rem,2.6vw,3rem)] px-(--gutter) w-max will-change-transform max-[900px]:!transform-none"
            ref={trackRef}
          >
            {galleryDetails.map((detail, index) => (
              <figure
                className={`w-[clamp(260px,30vw,520px)] flex-none ${index % 2 === 1 ? 'pt-[clamp(2rem,6vh,6rem)]' : ''} max-[900px]:w-[min(72vw,380px)] max-[900px]:[scroll-snap-align:center]`}
                key={detail.title}
                data-cursor="Detail"
              >
                <div className={`group relative overflow-hidden bg-taupe ${index % 3 === 0 ? 'aspect-square' : 'aspect-[4/5]'}`}>
                  <img
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
                    src={detail.image}
                    alt={detail.title}
                    loading="lazy"
                    decoding="async"
                    onLoad={refreshScrollTriggers}
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4 mt-[1.1rem] pt-[0.9rem] border-t border-line">
                  <strong className="font-display text-[1.35rem] font-light tracking-[-0.01em]">{detail.title}</strong>
                  <span className="text-[0.58rem] tracking-[0.18em] uppercase text-charcoal/50">{detail.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-8 pt-[clamp(1.8rem,4vh,3rem)] px-(--gutter) pb-[clamp(2rem,4vh,3rem)] max-[900px]:pt-4">
          <div className="relative flex-1 max-w-[32rem] h-px bg-charcoal/20 max-[900px]:hidden" aria-hidden="true">
            <span className="absolute inset-0 bg-charcoal origin-left scale-x-0" ref={progressRef} />
          </div>
          <span className="text-[0.6rem] font-medium tracking-[0.24em] uppercase text-charcoal/55">Scroll to explore &nbsp;→</span>
        </div>
      </div>
    </section>
  )
}
