import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from '../../assets/icons'
import { images } from '../../assets/images'
import { createHeroAnimation } from '../../animations/heroAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import MagneticButton from '../common/MagneticButton'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'

export default function HeroSection() {
  const rootRef = useRef(null)
  const mediaRef = useRef(null)
  const imageRef = useRef(null)
  const titleRef = useRef(null)
  const toplineRef = useRef(null)
  const supportRef = useRef(null)
  const actionsRef = useRef(null)
  const { scrollTo } = useLenis()

  useGSAPAnimation(
    () =>
      createHeroAnimation({
        root: rootRef.current,
        media: mediaRef.current,
        image: imageRef.current,
        title: titleRef.current,
        topline: toplineRef.current,
        support: supportRef.current,
        actions: actionsRef.current,
        navItems: [],
      }),
    [],
    rootRef,
  )

  const go = (target) => (event) => {
    event.preventDefault()
    scrollTo(target, { duration: 1.6 })
  }

  return (
    <section className="relative min-h-svh h-svh overflow-hidden bg-charcoal text-softwhite" id="top" ref={rootRef}>
      <div className="absolute inset-x-0 -top-[8%] -bottom-[8%] overflow-hidden will-change-transform" ref={mediaRef}>
        <img
          ref={imageRef}
          className="w-full h-full object-cover [object-position:center_55%] will-change-transform"
          src={images.hero}
          alt="A sunlit contemporary living room with layered natural materials"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          onLoad={refreshScrollTriggers}
        />
      </div>
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(22,21,18,0.72) 0%, rgba(22,21,18,0.32) 48%, rgba(22,21,18,0.12) 100%), linear-gradient(0deg, rgba(22,21,18,0.62) 0%, rgba(22,21,18,0.05) 46%, rgba(22,21,18,0.28) 100%)',
        }}
      />

      <div className="absolute inset-x-0 bottom-[clamp(5rem,9vh,8rem)] z-[2] container-site">
        <div className="flex items-center gap-4 mb-[clamp(1.2rem,2.5vw,2.2rem)]" ref={toplineRef}>
          <span className="text-[0.62rem] font-medium tracking-[0.3em] uppercase">Interior Architecture Studio</span>
          <i className="block w-[clamp(2rem,5vw,5rem)] h-px bg-current opacity-50 not-italic" aria-hidden="true" />
          <span className="text-[0.62rem] font-medium tracking-[0.3em] uppercase">Est. 2014</span>
        </div>

        <h1 className="display-hero max-w-[15ch] mb-[clamp(1.5rem,3vw,2.6rem)] [text-shadow:0_1px_40px_rgba(0,0,0,0.12)] [&_.split-line]:pb-[0.06em]" data-split ref={titleRef}>
          <span className="block">Spaces that</span>
          <span className="block">
            feel like <em className="font-light italic">home.</em>
          </span>
        </h1>

        <div className="flex items-end justify-between gap-[clamp(2rem,6vw,7rem)] max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-8">
          <p className="body-copy max-w-[39ch] text-softwhite/80" ref={supportRef}>
            We design thoughtful spaces that bring architecture, comfort, and
            everyday living together.
          </p>

          <div className="flex items-center gap-[clamp(1.5rem,3vw,3.5rem)] shrink-0 max-[560px]:flex-col max-[560px]:items-start max-[560px]:gap-[1.4rem]" ref={actionsRef}>
            <MagneticButton
              href="#work"
              onClick={go('#work')}
              className="text-softwhite"
              data-cursor="Explore"
            >
              Explore our work
              <ArrowUpRight className="transition-transform duration-[600ms] ease-[var(--ease-lux)] group-hover:translate-x-[0.45rem]" size={15} strokeWidth={1.5} />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              onClick={go('#contact')}
              className="text-softwhite"
              data-cursor="Talk to us"
            >
              Start a project
              <ArrowUpRight className="transition-transform duration-[600ms] ease-[var(--ease-lux)] group-hover:translate-x-[0.45rem]" size={15} strokeWidth={1.5} />
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="absolute left-(--gutter) bottom-[1.4rem] z-[2] flex items-center gap-[0.8rem] text-[0.55rem] font-medium tracking-[0.26em] uppercase opacity-70 max-[900px]:hidden" aria-hidden="true">
        <i className="block w-12 h-px bg-current relative overflow-hidden not-italic after:content-[''] after:absolute after:inset-0 after:bg-ivory after:-translate-x-full after:animate-[scrollHint_2.8s_var(--ease-lux)_infinite]" />
        <span>Scroll to explore</span>
        <ArrowDown size={12} strokeWidth={1.5} />
      </div>
      <div className="absolute right-(--gutter) bottom-[1.4rem] z-[2] text-[0.6rem] tracking-[0.24em] opacity-65 max-[900px]:hidden" aria-hidden="true">
        01 / 09
      </div>
    </section>
  )
}
