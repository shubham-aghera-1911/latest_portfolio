/**
 * SINGLE SOURCE OF TRUTH for all personal content.
 * Empty strings / null mean "not provided yet": the UI hides or disables the
 * related element instead of showing an invented value.
 */

export type ProjectStatus = 'completed' | 'in-development' | 'concept' | 'unspecified'

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  technologies: string[]
  thumbnail: string // path in /public, e.g. "/projects/heritagelens.jpg". Empty = generated placeholder
  githubUrl: string // empty = "coming soon" disabled button
  liveUrl: string
  status: ProjectStatus
  statusNote?: string
  featured: boolean
  accent: string
}

export const profile = {
  name: 'Shubham',
  monogram: 'SA',
  heroWord: 'SHUBHAM',
  heroTagline: 'BUILDING IDEAS INTO REALITY.',
  role: 'Software Developer',
  currentRole: 'Computer Science & Engineering Student',
  location: 'India',
  availability: 'OPEN TO OPPORTUNITIES',
  intro: 'I build thoughtful digital experiences, scalable applications, and creative solutions through code.',
  aboutParagraphs: [
    "I'm a Computer Science and Engineering student passionate about building meaningful software products. I enjoy turning complex problems into practical solutions through programming, design, and experimentation.",
    "I'm continuously exploring full-stack development, AI-powered applications, and modern web technologies while improving my problem-solving skills.",
  ],
  /** Put your photo at client/public/profile.jpg (portrait, ~4:5). Shown as-is, never altered. */
  photo: '/profile.jpg',
  photoAlt: 'Portrait of Shubham',
  facts: [
    { label: 'Studying', value: 'B.Tech, CSE' },
    { label: 'Institute', value: 'SVNIT Surat' },
    { label: 'Graduating', value: '2029 (expected)' },
    { label: 'Based in', value: 'India' },
  ],
  // value: null renders "—". Replace with real numbers; never fabricate.
  stats: [
    { label: 'Projects built', value: null as number | null, suffix: '' },
    { label: 'Technologies explored', value: null as number | null, suffix: '' },
    { label: 'Hackathons', value: null as number | null, suffix: '' },
    { label: 'Problems solved', value: null as number | null, suffix: '' },
  ],
}

export const social = {
  email: '', // e.g. 'you@example.com'
  github: '', // e.g. 'https://github.com/username'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/username'
  resume: '',
}

export const skillGroups = [
  { id: 'programming', title: 'Programming', icon: 'code', blurb: 'Languages I think and solve problems in.', items: ['C++', 'Python', 'JavaScript', 'TypeScript'] },
  { id: 'frontend', title: 'Frontend', icon: 'layout', blurb: 'Interfaces, layout and interaction.', items: ['HTML', 'CSS', 'React', 'Vite', 'Tailwind CSS'] },
  { id: 'backend', title: 'Backend', icon: 'server', blurb: 'Services and APIs.', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { id: 'database', title: 'Database', icon: 'database', blurb: 'Storing and modelling data.', items: ['PostgreSQL', 'MySQL', 'Prisma ORM'] },
  { id: 'tools', title: 'Tools', icon: 'wrench', blurb: 'Everyday workflow.', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
  { id: 'additional', title: 'Foundations', icon: 'sparkles', blurb: 'Core CS and emerging interests.', items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Web Development', 'AI Integration'] },
] as const

export const projects: Project[] = [
  {
    id: 'heritagelens',
    name: 'HeritageLens',
    tagline: 'AI-powered heritage exploration',
    description: 'An AI-powered heritage exploration platform designed to make historical and cultural places more accessible through interactive technology.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'Gemini API'],
    thumbnail: '',
    githubUrl: '',
    liveUrl: '',
    status: 'unspecified',
    featured: true,
    accent: '#8B5CF6',
  },
  {
    id: 'expense-tracker-pro',
    name: 'Expense Tracker Pro',
    tagline: 'Personal finance, understood',
    description: 'A personal finance management application designed to help users track expenses, monitor spending, and understand their financial habits.',
    technologies: [], // TODO: fill from the actual repository
    thumbnail: '',
    githubUrl: '',
    liveUrl: '',
    status: 'unspecified',
    featured: true,
    accent: '#00D4FF',
  },
  {
    id: 'traceai',
    name: 'TraceAI — Visual AI Debugging Assistant',
    tagline: 'Debugging, visualised',
    description: 'An experimental developer tool focused on visualizing debugging workflows and helping developers understand errors through AI-assisted analysis.',
    technologies: [], // TODO: add stack
    thumbnail: '',
    githubUrl: '',
    liveUrl: '',
    status: 'in-development',
    statusNote: 'Experimental — still being built.',
    featured: true,
    accent: '#8B5CF6',
  },
  {
    id: 'freelanceos',
    name: 'FreelanceOS',
    tagline: 'A workspace for freelancers',
    description: 'A productivity and project-management platform concept for freelancers.',
    technologies: [], // TODO: add stack
    thumbnail: '',
    githubUrl: '',
    liveUrl: '',
    status: 'concept',
    statusNote: 'Concept stage. Update this once implementation begins.',
    featured: true,
    accent: '#00D4FF',
  },
]

export interface TimelineItem { id: string; period: string; title: string; place?: string; body: string; kind: 'education' | 'hackathon' | 'project' | 'learning' }

export const timeline: TimelineItem[] = [
  { id: 'btech', kind: 'education', period: 'Expected 2029', title: 'B.Tech — Computer Science and Engineering', place: 'Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat', body: 'Building a foundation in algorithms, systems, databases and software engineering.' },
  { id: 'hackathons', kind: 'hackathon', period: 'Ongoing', title: 'Hackathon participation', body: 'Prototyping ideas quickly with teammates under real deadlines. Add event names and outcomes here.' },
  { id: 'projects', kind: 'project', period: 'Ongoing', title: 'Personal development projects', body: 'HeritageLens, Expense Tracker Pro and experiments like TraceAI: learning by shipping real things.' },
  { id: 'learning', kind: 'learning', period: 'Ongoing', title: 'Technical learning', body: 'Full-stack development, database design, data structures & algorithms, and AI-powered applications.' },
]

export const exploring = [
  'Advanced React', 'Backend development', 'Database design', 'Data Structures and Algorithms', 'AI-powered applications', 'WebGPU and 3D web development',
]

export const nav = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' }, { id: 'experience', label: 'Experience' }, { id: 'contact', label: 'Contact' },
]
