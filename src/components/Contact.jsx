import { FiMail, FiSend } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn, FaFacebookF } from 'react-icons/fa'
import Reveal from './Reveal'
import { profile } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="contact-card">
          <span className="section-tag" style={{ marginBottom: 8 }}>
            Get In Touch
          </span>
          <h2>
            Let's build something <span className="gradient-text">amazing</span>{' '}
            together.
          </h2>
          <p>
            Have a project in mind, an opportunity, or just want to say hi? My
            inbox is always open — I'll get back to you as soon as I can.
          </p>

          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <FiMail /> {profile.email}
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              Send a message <FiSend />
            </a>
          </div>

          <div className="contact-socials">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={profile.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
