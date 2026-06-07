import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import Reveal from './Reveal'
import { projects } from '../data'

// Move a CSS spotlight to follow the pointer inside each card.
function handleMove(e) {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  card.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <span className="section-tag">Selected Work</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title">
            Projects I'm <span className="gradient-text">proud of</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-subtitle">
            A selection of interfaces and apps I've designed and built. Each one
            sharpened a different part of my craft.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((p, idx) => (
            <Reveal key={p.title} delay={0.06 * idx}>
              <article
                className="project glass"
                data-accent={p.accent}
                onMouseMove={handleMove}
              >
                <div className="project-top">
                  <span className="project-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="project-links">
                    <a href={p.repo} target="_blank" rel="noreferrer" aria-label="Source code">
                      <FiGithub />
                    </a>
                    <a href={p.link} target="_blank" rel="noreferrer" aria-label="Live demo">
                      <FiArrowUpRight />
                    </a>
                  </div>
                </div>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
