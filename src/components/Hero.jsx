import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn, FaFacebookF } from 'react-icons/fa'
import { profile } from '../data'

// Cycling typewriter effect for the role line.
function useTypewriter(words, { type = 90, erase = 45, hold = 1500 } = {}) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    let delay = deleting ? erase : type

    if (!deleting && text === word) {
      delay = hold
      const t = setTimeout(() => setDeleting(true), delay)
      return () => clearTimeout(t)
    }
    if (deleting && text === '') {
      setDeleting(false)
      setI((v) => (v + 1) % words.length)
      return
    }
    const t = setTimeout(() => {
      setText((cur) =>
        deleting ? cur.slice(0, -1) : word.slice(0, cur.length + 1)
      )
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, words, type, erase, hold])

  return text
}

const lineParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const lineChild = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <header id="home" className="hero">
      <div className="container hero-grid">
        {/* Left — copy */}
        <div>
          <motion.div
            className="hero-badge glass"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="dot" />
            Available for freelance & internships
          </motion.div>

          <motion.h1 variants={lineParent} initial="hidden" animate="show">
            <span className="line">
              <motion.span style={{ display: 'inline-block' }} variants={lineChild}>
                Hi, I'm
              </motion.span>
            </span>
            <span className="line">
              <motion.span
                style={{ display: 'inline-block' }}
                variants={lineChild}
                className="gradient-text"
              >
                {profile.firstName}
              </motion.span>
            </span>
            <span className="line">
              <motion.span style={{ display: 'inline-block' }} variants={lineChild}>
                {profile.lastName}
              </motion.span>
            </span>
          </motion.h1>

          <div className="hero-role">
            <span className="typed">{typed}</span>
            <span className="caret" />
          </div>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
          >
            <a className="btn btn-primary" href="#work">
              View My Work <FiArrowDown />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in Touch <FiMail />
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={profile.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
          </motion.div>
        </div>

        {/* Right — orbit visual */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
        >
          <div className="orbit orbit-2">
            <span className="chip">Framer Motion</span>
          </div>
          <div className="orbit orbit-1">
            <span className="chip">React</span>
          </div>

          <motion.div
            className="avatar-card"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="avatar-ring">KR</div>
            <div className="ac-name">{profile.name}</div>
            <div className="ac-role">{profile.role}</div>
          </motion.div>
        </motion.div>
      </div>

      <div className="scroll-cue">
        <div className="mouse" />
        <span>Scroll</span>
      </div>
    </header>
  )
}
