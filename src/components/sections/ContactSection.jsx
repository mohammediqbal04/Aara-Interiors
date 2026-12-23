import { useRef } from 'react'
import { ArrowUpRight, AtSign } from '../../assets/icons'
import {
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import MagneticButton from '../common/MagneticButton'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'

const CURRENT_YEAR = new Date().getFullYear()

export default function ContactSection() {
  const rootRef = useRef(null)
  const { scrollTo } = useLenis()

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="bg-charcoal text-ivory pt-[clamp(7rem,13vw,14rem)] overflow-hidden" id="contact" ref={rootRef}>
      <div className="container-site">
        <span className="eyebrow text-taupe mb-[clamp(2rem,4vw,3.5rem)] before:content-[''] before:block before:w-[1.8rem] before:h-px before:bg-current before:opacity-55 before:shrink-0" data-reveal>
          Begin a conversation
        </span>

        <h2 className="display-xl max-w-[16ch]" data-split>
          <span className="block">Let&apos;s create</span>
          <span className="block">
            something <em className="font-light italic">meaningful.</em>
          </span>
        </h2>

        <div className="grid grid-cols-12 gap-8 items-end mt-[clamp(3rem,6vw,6rem)] max-[900px]:block">
          <p className="body-copy col-span-5 max-w-[34ch] text-softwhite/65 max-[900px]:max-w-[42ch] max-[900px]:mb-10" data-reveal>
            Your dream space begins with a conversation.
          </p>
          <div className="col-span-4 col-start-9 justify-self-end max-[900px]:col-auto">
            <MagneticButton
              href="mailto:studio@aara.design?subject=New%20project%20enquiry"
              className="bg-softwhite text-charcoal px-7 py-5 border border-softwhite transition-[background-color,color] duration-[600ms] ease-[var(--ease-lux)] hover:bg-transparent hover:text-softwhite [&>span:last-child]:hidden"
              data-cursor="Email us"
            >
              Start your project
              <ArrowUpRight className="transition-transform duration-[600ms] ease-[var(--ease-lux)] group-hover:translate-x-[0.45rem]" size={15} strokeWidth={1.5} />
            </MagneticButton>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-[clamp(1.5rem,3vw,3rem)] mt-[clamp(6rem,11vw,12rem)] pt-8 border-t border-[rgba(250,249,246,0.2)] max-[900px]:grid-cols-2 max-[900px]:gap-y-12 max-[560px]:grid-cols-1">
          <div data-reveal>
            <span className="block text-[0.6rem] font-medium tracking-[0.26em] uppercase text-taupe mb-[1.2rem]">Email</span>
            <a className="inline-block font-display text-[clamp(1.25rem,1.8vw,2rem)] leading-[1.25] font-light transition-colors duration-500 hover:text-taupe" href="mailto:studio@aara.design">
              studio@aara.design
            </a>
          </div>
          <div data-reveal>
            <span className="block text-[0.6rem] font-medium tracking-[0.26em] uppercase text-taupe mb-[1.2rem]">Telephone</span>
            <a className="inline-block font-display text-[clamp(1.25rem,1.8vw,2rem)] leading-[1.25] font-light transition-colors duration-500 hover:text-taupe" href="tel:+912249912040">
              +91 22 4991 2040
            </a>
          </div>
          <div data-reveal>
            <span className="block text-[0.6rem] font-medium tracking-[0.26em] uppercase text-taupe mb-[1.2rem]">Studio</span>
            <span className="inline-block font-display text-[clamp(1.25rem,1.8vw,2rem)] leading-[1.25] font-light">
              Mumbai, India
              <small className="block mt-[0.6rem] font-sans text-[0.75rem] tracking-[0.04em] text-softwhite/50">Colaba / Andheri West</small>
            </span>
          </div>
          <div data-reveal>
            <span className="block text-[0.6rem] font-medium tracking-[0.26em] uppercase text-taupe mb-[1.2rem]">Follow</span>
            <a
              className="inline-flex items-center gap-2 font-display text-[clamp(1.25rem,1.8vw,2rem)] leading-[1.25] font-light transition-colors duration-500 hover:text-taupe"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
              <AtSign size={15} strokeWidth={1.4} className="inline ml-2" />
            </a>
          </div>
        </div>

        <footer className="mt-[clamp(7rem,13vw,13rem)] pt-8 border-t border-[rgba(250,249,246,0.2)]">
          <span className="block w-full font-display text-[clamp(7rem,25.5vw,28rem)] leading-[0.74] font-light tracking-[-0.055em] text-center whitespace-nowrap text-ivory -ml-[0.04em]" data-reveal>
            AARA
          </span>
          <div className="flex flex-wrap justify-between gap-x-12 gap-y-6 py-10 pb-8 text-[0.62rem] tracking-[0.18em] uppercase text-softwhite/50 max-[560px]:flex-col">
            <span>© {CURRENT_YEAR} AARA Studio</span>
            <span>Interior architecture &amp; design</span>
            <a
              href="#top"
              className="hover:text-ivory transition-colors"
              onClick={(event) => {
                event.preventDefault()
                scrollTo('#top', { duration: 1.8 })
              }}
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
