import { FiCheck } from 'react-icons/fi'
import Reveal from './Reveal'
import { about, profile } from '../data'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <span className="section-tag">About Me</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title">
            {about.heading.split(' ').slice(0, 2).join(' ')}{' '}
            <span className="gradient-text">
              {about.heading.split(' ').slice(2).join(' ')}
            </span>
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-copy" delay={0.1}>
            {about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            <ul className="about-highlights">
              {about.highlights.map((h) => (
                <li key={h}>
                  <span className="tick">
                    <FiCheck />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="about-feature" delay={0.2}>
            <h3>
              <span className="gradient-text">{'<Developer />'}</span>
            </h3>
            <p style={{ color: 'var(--text-soft)' }}>
              Based in {profile.location}. Currently studying at{' '}
              <strong style={{ color: 'var(--text)' }}>{profile.school}</strong>.
            </p>
            <div className="code">
              <span className="k">const</span> developer = {'{'}
              {'\n'}  name: <span className="s">'{profile.name}'</span>,
              {'\n'}  role: <span className="s">'{profile.role}'</span>,
              {'\n'}  stack: [<span className="s">'React'</span>,{' '}
              <span className="s">'TypeScript'</span>,{' '}
              <span className="s">'Vite'</span>],
              {'\n'}  <span className="p">loves</span>: <span className="s">'clean UI & motion'</span>,
              {'\n'}  available: <span className="p">true</span>,
              {'\n'}
              {'}'};
            </div>
          </Reveal>
        </div>

        {/* Stats strip */}
        <div className="stats">
          {profile.stats.map((s, idx) => (
            <Reveal key={s.label} className="stat glass" delay={0.1 * idx}>
              <div className="num gradient-text">{s.value}</div>
              <div className="lbl">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
