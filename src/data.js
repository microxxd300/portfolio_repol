// ---------------------------------------------------------------------------
// Central content for the portfolio. Edit here to update copy everywhere.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Kenth Charles Repollo',
  firstName: 'Kenth Charles',
  lastName: 'Repollo',
  role: 'React Frontend Developer',
  roles: [
    'React Frontend Developer',
    'UI Engineer',
    'Interface Designer',
    'Web Experience Builder',
  ],
  school: 'Davao Del Norte State College',
  location: 'Davao del Norte, Philippines',
  tagline:
    'I craft fast, expressive, and delightful interfaces with React — turning ideas into pixel-perfect, interactive web experiences.',
  email: 'kenthcharles.repollo@example.com',
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://www.linkedin.com/',
    facebook: 'https://www.facebook.com/',
  },
  stats: [
    { value: '20+', label: 'Projects Built' },
    { value: '3+', label: 'Years Coding' },
    { value: '∞', label: 'Cups of Coffee' },
  ],
}

export const about = {
  heading: 'Turning concepts into living interfaces.',
  paragraphs: [
    `I'm Kenth Charles Repollo, a React Frontend Developer and Computer Science student at ${'Davao Del Norte State College'}. I specialize in building modern, responsive, and highly interactive user interfaces that feel as good as they look.`,
    `My toolkit centers on React and its ecosystem, but I love every layer of the frontend — from semantic markup and accessible components to fluid motion design and performance tuning. I obsess over the little details that make a product feel polished.`,
    `When I'm not shipping components, I'm exploring new design trends, contributing to side projects, and leveling up my craft one commit at a time.`,
  ],
  highlights: [
    'Component-driven architecture',
    'Pixel-perfect, responsive layouts',
    'Smooth motion & micro-interactions',
    'Accessible & semantic markup',
  ],
}

// Each skill has a 0–100 proficiency used for the animated meters.
export const skills = [
  { name: 'React', level: 92, icon: 'react' },
  { name: 'JavaScript (ES6+)', level: 90, icon: 'js' },
  { name: 'TypeScript', level: 80, icon: 'ts' },
  { name: 'HTML5 & CSS3', level: 94, icon: 'html' },
  { name: 'Tailwind CSS', level: 88, icon: 'tailwind' },
  { name: 'Framer Motion', level: 82, icon: 'motion' },
  { name: 'Next.js', level: 78, icon: 'next' },
  { name: 'Git & GitHub', level: 85, icon: 'git' },
  { name: 'Node.js', level: 72, icon: 'node' },
  { name: 'Figma', level: 80, icon: 'figma' },
]

export const projects = [
  {
    title: 'Nova Dashboard',
    blurb:
      'A real-time analytics dashboard with animated charts, dark mode, and a fully responsive component library built from scratch.',
    tags: ['React', 'TypeScript', 'Recharts', 'Tailwind'],
    accent: 'violet',
    link: '#',
    repo: '#',
  },
  {
    title: 'Lumen Storefront',
    blurb:
      'A snappy e-commerce front end featuring product filtering, a persistent cart, and buttery-smooth page transitions.',
    tags: ['React', 'Zustand', 'Framer Motion', 'Stripe'],
    accent: 'cyan',
    link: '#',
    repo: '#',
  },
  {
    title: 'Pulse Music',
    blurb:
      'A music streaming UI clone with an animated audio visualizer, dynamic theming, and a custom React player hook.',
    tags: ['React', 'Web Audio API', 'CSS', 'Vite'],
    accent: 'pink',
    link: '#',
    repo: '#',
  },
  {
    title: 'Atlas Travel',
    blurb:
      'A travel-planning app with an interactive map, itinerary builder, and weather integration powered by public APIs.',
    tags: ['Next.js', 'Mapbox', 'React Query', 'Tailwind'],
    accent: 'amber',
    link: '#',
    repo: '#',
  },
  {
    title: 'TaskFlow',
    blurb:
      'A drag-and-drop kanban board with optimistic updates, keyboard shortcuts, and local-first persistence.',
    tags: ['React', 'dnd-kit', 'IndexedDB', 'Vite'],
    accent: 'emerald',
    link: '#',
    repo: '#',
  },
  {
    title: 'Aurora Portfolio Kit',
    blurb:
      'An open-source, themeable portfolio starter (the one you are looking at!) with motion presets and reusable sections.',
    tags: ['React', 'Framer Motion', 'CSS', 'Open Source'],
    accent: 'violet',
    link: '#',
    repo: '#',
  },
]

export const timeline = [
  {
    period: '2022 — Present',
    title: 'BS in Computer Science',
    org: 'Davao Del Norte State College',
    kind: 'education',
    desc: 'Focused on software engineering, data structures, and web technologies while building real-world React projects on the side.',
  },
  {
    period: '2023 — Present',
    title: 'Freelance React Developer',
    org: 'Remote',
    kind: 'work',
    desc: 'Designing and developing responsive web interfaces for small businesses and student organizations, from concept to deployment.',
  },
  {
    period: '2023',
    title: 'Frontend Developer Intern',
    org: 'Student Tech Org',
    kind: 'work',
    desc: 'Built reusable component libraries and improved page performance and accessibility across multiple internal tools.',
  },
  {
    period: '2021',
    title: 'Started the Frontend Journey',
    org: 'Self-taught',
    kind: 'milestone',
    desc: 'Fell in love with the web — began with HTML, CSS & JavaScript, then dove deep into the React ecosystem.',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]
