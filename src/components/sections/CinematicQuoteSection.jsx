import { useRef } from 'react'
import { images } from '../../assets/images'
import {
  createCinematicImageAnimation,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function CinematicQuoteSection() {
  const rootRef = useRef(null)
  const imageRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      createCinematicImageAnimation({ root: scope, image: imageRef.current })
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="relative h-[120svh] min-h-[720px] overflow-hidden bg-charcoal text-softwhite max-[900px]:h-svh max-[900px]:min-h-[560px]" ref={rootRef}>
      <div className="absolute inset-x-0 -top-[12%] -bottom-[12%] overflow-hidden">
        <img
          ref={imageRef}
          className="w-full h-full object-cover [object-position:center_50%] will-change-transform"
          src={images.quote}
          alt="Atmospheric interior with sculptural lighting and warm architectural finishes"
          loading="lazy"
          decoding="async"
          onLoad={refreshScrollTriggers}
        />
      </div>
      <div className="absolute inset-0 bg-[rgba(18,17,15,0.44)]" aria-hidden="true" />
      <div className="absolute inset-0 z-[2] grid place-items-center px-(--gutter) text-center">
        <h2 className="font-display text-[clamp(2.8rem,7.4vw,8.5rem)] leading-[1.02] font-light tracking-[-0.035em] max-w-[16ch] text-balance [&_.split-line]:pb-[0.06em]" data-split>
          <span className="block">Good design is not just seen.</span>
          <span className="block">It&apos;s felt.</span>
        </h2>
      </div>
      <span className="absolute left-(--gutter) bottom-10 text-[0.6rem] tracking-[0.26em] uppercase opacity-70">
        AARA — Interior Architecture
      </span>
    </section>
  )
}
