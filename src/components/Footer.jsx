import { FiArrowUp, FiHeart } from 'react-icons/fi'
import { profile } from '../data'

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with{' '}
          <FiHeart className="heart" style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
          using React.
        </span>
        <span style={{ color: 'var(--text-soft)' }}>{profile.school}</span>
        <button className="to-top" onClick={toTop} aria-label="Back to top">
          <FiArrowUp />
        </button>
      </div>
    </footer>
  )
}
