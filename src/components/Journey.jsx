import { FiBriefcase, FiBookOpen, FiStar } from 'react-icons/fi'
import Reveal from './Reveal'
import { timeline } from '../data'

const kindIcon = {
  work: <FiBriefcase />,
  education: <FiBookOpen />,
  milestone: <FiStar />,
}

export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="container">
        <Reveal>
          <span className="section-tag">My Journey</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title">
            Education & <span className="gradient-text">experience</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-subtitle">
            The path that shaped me as a developer — from first lines of code to
            shipping real projects.
          </p>
        </Reveal>

        <div className="timeline">
          {timeline.map((item, idx) => (
            <Reveal key={item.title} className="tl-item" delay={0.06 * idx}>
              <span className="tl-dot">{kindIcon[item.kind]}</span>
              <div className="tl-period">{item.period}</div>
              <div className="tl-card glass">
                <h3>{item.title}</h3>
                <div className="tl-org">{item.org}</div>
                <p>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
