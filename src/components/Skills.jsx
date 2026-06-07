import { motion } from 'framer-motion'
import {
  FaReact,
  FaHtml5,
  FaGitAlt,
  FaNodeJs,
  FaFigma,
} from 'react-icons/fa'
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiNextdotjs,
} from 'react-icons/si'
import Reveal from './Reveal'
import { skills } from '../data'

const iconMap = {
  react: <FaReact color="#61dafb" />,
  js: <SiJavascript color="#f7df1e" />,
  ts: <SiTypescript color="#3178c6" />,
  html: <FaHtml5 color="#e44d26" />,
  tailwind: <SiTailwindcss color="#38bdf8" />,
  motion: <SiFramer color="#a78bfa" />,
  next: <SiNextdotjs />,
  git: <FaGitAlt color="#f05032" />,
  node: <FaNodeJs color="#3c873a" />,
  figma: <FaFigma color="#f24e1e" />,
}

const marqueeItems = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Next.js',
  'Vite',
  'Node.js',
  'Figma',
  'Git',
  'REST APIs',
  'Accessibility',
  'Responsive Design',
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <span className="section-tag">Skills & Tools</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title">
            My technical <span className="gradient-text">toolbox</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-subtitle">
            A blend of modern frameworks, design tools, and best practices I use
            to ship polished, performant interfaces.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skills.map((s, idx) => (
            <Reveal key={s.name} className="skill glass" delay={0.04 * idx}>
              <div className="skill-head">
                <span className="skill-name">
                  <span className="ic">{iconMap[s.icon]}</span>
                  {s.name}
                </span>
                <span className="skill-pct">{s.level}%</span>
              </div>
              <div className="skill-bar">
                <motion.div
                  className="skill-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.1, ease: 'easeOut' }}
                />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="marquee">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span className="marquee-item" key={i}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
