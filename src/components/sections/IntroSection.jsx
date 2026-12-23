import { useRef } from 'react'
import { images } from '../../assets/images'
import {
  createClipAnimations,
  createParallaxAnimations,
  createRevealAnimations,
  createSplitHeadings,
  refreshScrollTriggers,
} from '../../animations/scrollAnimations'
import RevealImage from '../common/RevealImage'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function IntroSection() {
  const rootRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createClipAnimations(scope)
      createParallaxAnimations(scope)
      const cleanupSplitHeadings = createSplitHeadings(scope)
      refreshScrollTriggers(0)
      return cleanupSplitHeadings
    },
    [],
    rootRef,
  )

  return (
    <section className="section-y pt-[clamp(1rem,1vw,1rem)] pb-[clamp(5rem,9vw,10rem)]" id="studio" ref={rootRef}>
      <div className="container-site">
        <div className="grid grid-cols-12 gap-[clamp(1.5rem,3vw,3rem)] items-start max-[900px]:block">
          <h2 className="display-xl col-span-8 max-w-[14ch] [&_.split-line]:pb-[0.05em] max-[1200px]:col-span-9 max-[900px]:max-w-[18ch]" data-split>
            <span className="block">Beyond interiors.</span>
            <span className="block">
              We create <em className="font-light italic">experiences.</em>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-[clamp(1.5rem,3vw,3rem)] items-end mt-[clamp(4rem,9vw,10rem)] max-[900px]:flex max-[900px]:flex-col max-[900px]:gap-[2.6rem] max-[900px]:mt-14">
          <div className="col-span-7 min-w-0 max-[1200px]:col-span-7 max-[900px]:col-auto">
            <RevealImage
              className="relative w-full aspect-[16/8.2] overflow-hidden bg-taupe [clip-path:inset(0_0_0_0)] max-[900px]:aspect-[4/3] max-[560px]:aspect-[3/4]"
              imgClassName="w-full h-[112%] object-cover [object-position:center_58%] will-change-transform"
              src={images.intro}
              alt="Warm minimalist living space with sculptural furniture and natural light"
            />
            <div className="flex justify-between gap-8 mt-[1.2rem] text-[0.62rem] tracking-[0.2em] uppercase text-charcoal/55 max-[560px]:flex-col max-[560px]:gap-[0.4rem]" data-reveal>
              <span>01 — Living, considered</span>
              <span>Mumbai / 2025</span>
            </div>
          </div>

          <div className="col-span-4 col-start-9 pb-6 max-[1200px]:col-span-5 max-[1200px]:col-start-8 max-[900px]:col-auto max-[900px]:pb-0 max-[900px]:max-w-[46ch]">
            <span className="eyebrow text-brown mb-8 before:content-[''] before:block before:w-[1.8rem] before:h-px before:bg-current before:opacity-55 before:shrink-0" data-reveal>
              Our philosophy
            </span>
            <p className="body-copy text-pretty" data-reveal>
              A home is never just a room. It is the quiet morning light, the
              texture of a wall under your hand, the way a space holds a
              conversation — and the way it lets you be entirely yourself.
            </p>
            <p className="body-copy text-pretty mt-[1.4rem]" data-reveal>
              We work slowly and deliberately, shaping architecture, material
              and atmosphere into homes that feel effortless long after the
              last detail is placed.
            </p>
            <div className="mt-[2.6rem] flex items-center gap-4 font-display text-2xl italic text-brown" data-reveal>
              <i className="h-px w-10 bg-current not-italic" aria-hidden="true" />
              AARA Studio
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
