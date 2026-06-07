import { motion } from 'framer-motion'

// Decorative, fixed animated backdrop: aurora blobs + grid + noise.
export default function Background() {
  return (
    <div className="bg-wrap" aria-hidden="true">
      <motion.div
        className="blob blob-1"
        animate={{ x: [0, 40, -20, 0], y: [0, 30, 60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob blob-2"
        animate={{ x: [0, -50, 20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob blob-3"
        animate={{ x: [0, 30, -40, 0], y: [0, -40, 10, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="bg-grid" />
      <div className="bg-noise" />
    </div>
  )
}
