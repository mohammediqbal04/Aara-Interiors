import { useRef } from 'react'
import { ArrowUpRight } from '../../assets/icons'
import { projects } from '../../data/content'
import {
  createClipAnimations,
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import SectionHeading from '../common/SectionHeading'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'

const placements = [
  'md:col-span-8 md:col-start-1 md:mt-0',
  'md:col-span-4 md:col-start-9 md:mt-[clamp(6rem,14vw,15rem)]',
  'md:col-span-5 md:col-start-2 md:mt-0',
  'md:col-span-5 md:col-start-8 md:mt-[clamp(4rem,9vw,10rem)]',
  'md:col-span-7 md:col-start-1 md:mt-0',
  'md:col-span-4 md:col-start-9 md:mt-[clamp(5rem,12vw,13rem)]',
]

const mediaRatios = [
  'aspect-[16/11] max-[900px]:aspect-[4/3]',
  'aspect-[3/4] max-[900px]:aspect-[4/3]',
  'aspect-[3/4] max-[900px]:aspect-[4/3]',
  'aspect-[4/5] max-[900px]:aspect-[4/3]',
  'aspect-[16/11] max-[900px]:aspect-[4/3]',
  'aspect-[3/4] max-[900px]:aspect-[4/3]',
]

export default function ProjectsSection() {
  const rootRef = useRef(null)
  const { scrollTo } = useLenis()

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createClipAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="section-y" id="work" ref={rootRef}>
      <div className="container-site">
        <div className="flex items-end justify-between gap-12 mb-[clamp(4rem,8vw,8rem)] max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-6">
          <SectionHeading
            eyebrow="Selected work"
            lines={["Spaces we've", 'brought to life.']}
          />
          <p className="body-copy max-w-[30ch] text-charcoal/60 pb-[0.6rem]" data-reveal>
            A collection of homes shaped around the people who live in them —
            each one a study in light, material and quiet restraint.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-x-[clamp(1.25rem,3vw,3.5rem)] gap-y-[clamp(5rem,10vw,11rem)] max-[900px]:block">
          {projects.map((project, index) => (
            <a
              className={`group relative block min-w-0 ${placements[index] || ''} max-[900px]:mb-[clamp(4rem,12vw,7rem)] max-[900px]:last:mb-0`}
              href="#contact"
              key={project.name}
              data-cursor="View"
              onClick={(event) => {
                event.preventDefault()
                scrollTo('#contact', { duration: 1.5 })
              }}
            >
              <figure className={`relative overflow-hidden bg-[#d8d1c5] [clip-path:inset(0_0_0_0)] ${mediaRatios[index] || 'aspect-[4/3]'}`} data-clip>
                <img
                  className="w-full h-full object-cover transition-[transform,filter] duration-[1400ms,1200ms] ease-[var(--ease-lux)] will-change-transform group-hover:scale-[1.075] group-hover:saturate-[1.06]"
                  src={project.image}
                  alt={`${project.name} — ${project.location}`}
                  loading="lazy"
                  decoding="async"
                  onLoad={refreshScrollTriggers}
                />
                <span className="absolute inset-0 bg-[rgba(24,22,19,0.12)] opacity-0 transition-opacity duration-[900ms] ease-[var(--ease-lux)] group-hover:opacity-100" aria-hidden="true" />
                <span className="absolute right-[1.4rem] bottom-[1.4rem] z-[2] inline-flex items-center gap-[0.6rem] text-softwhite text-[0.6rem] font-medium tracking-[0.22em] uppercase opacity-0 translate-y-[10px] transition-[opacity,transform] duration-[700ms] ease-[var(--ease-lux)] group-hover:opacity-100 group-hover:translate-y-0">
                  View project
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </span>
              </figure>
              <div className="flex items-start justify-between gap-6 mt-[1.4rem] pt-[1.2rem] border-t border-line max-[560px]:flex-col max-[560px]:gap-[0.4rem]" data-reveal>
                <div>
                  <h3 className="font-display text-[clamp(1.7rem,2.5vw,2.85rem)] font-light leading-[1.05] tracking-[-0.02em]">{project.name}</h3>
                  <p className="mt-[0.55rem] text-[0.68rem] tracking-[0.16em] uppercase text-charcoal/50">
                    {project.location} &nbsp;—&nbsp; {project.category}
                  </p>
                </div>
                <span className="font-display text-[1.2rem] italic text-brown whitespace-nowrap">{project.year}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
