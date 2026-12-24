import { hero, meta } from '../content/site'
import { HeroCanvas } from '../components/HeroCanvas'
import { HeadingParticles } from '../components/HeadingParticles'

export function Hero() {
  return (
    <section id="top" className="hero-section relative">
      <HeroCanvas />
      <div className="hero-stage relative mx-auto w-full">
        <h1 className="hero-title" aria-label="Web Developer and ML Engineer">
          <span className="hero-title-line">
            <span className="hero-line-text">Web Developer</span>
            <HeadingParticles />
          </span>
          <span className="hero-title-line">
            <span className="hero-line-text">&amp; ML Engineer</span>
            <HeadingParticles />
          </span>
        </h1>

        <div className="hero-portrait" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}${meta.avatar}`} alt="" fetchPriority="high" />
        </div>

        <div className="hero-outline" aria-hidden="true">
          <span className="hero-title-line"><span className="hero-line-text">&amp; ML Engineer</span></span>
        </div>

        <div className="hero-caption">
          <p>{hero.role}</p>
        </div>
        <div className="hero-links">
          <a href="#work">Projects</a>
          <a href="#about">About</a>
        </div>
      </div>

      <a href="#about" className="scroll-dial" aria-label="Scroll down to About">
        <svg className="scroll-dial-ring" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <path id="scroll-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text>
            <textPath href="#scroll-circle" textLength="238.7">SCROLL DOWN SCROLL DOWN </textPath>
          </text>
        </svg>
        <span className="scroll-dial-center" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 4v15m-6-6 6 6 6-6" />
          </svg>
        </span>
      </a>
    </section>
  )
}

export default Hero
