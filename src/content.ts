// All page copy lives here so it can be edited without touching layout code.
// Every claim matches Olusegun_Adeyemi_Final_CV.pdf (December 2026).
import farmhackai from './assets/shots/farmhackai.jpg'
import handly from './assets/shots/handly-full.jpg'
import equalyz from './assets/shots/equalyz-full.jpg'
import skillsprint from './assets/shots/skillsprint-full.jpg'
import iwillvote from './assets/shots/iwillvote-full.jpg'
import farmsempire from './assets/shots/farmsempire-full.jpg'
import macwatson from './assets/shots/macwatson-full.jpg'
import kbright from './assets/shots/kbright-full.jpg'
import confluence from './assets/shots/confluence-full.jpg'
import dsn from './assets/shots/dsn-full.jpg'
import unitylifecare from './assets/shots/unitylifecare-full.jpg'
import tabhse from './assets/shots/tabhse-full.jpg'

export const profile = {
  name: 'Olusegun Adeyemi',
  role: 'Software engineer, applied AI and full-stack',
  headline: 'Ten years of production software. Now building AI that is tested before it ships.',
  location: 'Lagos, Nigeria. Open to remote roles.',
  /** Small line above the homepage headline. */
  kicker: 'Olusegun Adeyemi, software engineer in Lagos',
  intro:
    'I work across applied AI and full-stack development. I deliver production systems for healthcare, education, research and business operations: 30+ projects for clients in Africa, Europe, Australia and Canada, with teams of up to six.',
  cvUrl: '/Olusegun_Adeyemi_CV.pdf',
  links: [
    { label: 'GitHub', href: 'https://github.com/mrseewhy' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/witholusegun/' },
  ],
  // Optional. The CV already lists your email, so adding it here exposes nothing new.
  email: '',
}

/** The case studies listed on the homepage and the Work page, in order, by slug. */
export const featured = ['global-drug-development', 'tidy-plan-managers', 'confluence', 'farmhackai', 'handly-ai', 'total']

export const workIntro = 'Client systems and independent projects, with the decisions behind them.'

export type Story = {
  client: string
  role: string
  period: string
  title: string
  body: string
  outcome: string
  /** Slug of the case study this entry links to, if any. */
  study?: string
}

export const production: Story[] = [
  {
    client: 'Bigyard Digital',
    role: 'Lead engineer',
    period: 'Jan 2023 to now',
    title: 'Software delivery for clients in five countries',
    body: 'I lead delivery from requirements and architecture through deployment and maintenance, for clients in Nigeria, South Africa, the UK, Australia and Canada. I run teams of up to six, review their work and mentor junior engineers.',
    outcome: 'Rebuilt a slow production site in React, bringing page load under 400 ms.',
  },
  {
    client: 'Tidy Plan Managers, Australia',
    role: 'Built at Bigyard Digital',
    period: '',
    title: 'NDIS plan-management platform',
    body: 'Digitised plan-management workflows that staff had been doing by hand, with role-based access and relational data models.',
    outcome: 'Key processes that took weeks now take minutes.',
    study: 'tidy-plan-managers',
  },
  {
    client: 'Data Science Nigeria',
    role: 'Web developer and team lead',
    period: 'Sep 2020 to Dec 2022',
    title: 'Public platforms with 100,000+ monthly visitors',
    body: 'I owned deployment, hosting, performance and production operations, strengthened security after a major attack, and built features with the programme and communications teams.',
    outcome: 'Server response went from nearly a minute to under one second through caching, an edge firewall and performance work.',
    study: 'data-science-nigeria',
  },
  {
    client: 'North Studio, Canada',
    role: 'Software engineer, remote contract',
    period: 'Sep 2019 to Jan 2020',
    title: 'Global Drug Development Process Map',
    body: 'Frontend engineer in a team of three on the redesign of an interactive map for research teams. I designed the map’s JSON content structure, agreed its format with the backend engineer and set a naming scheme both frontend engineers followed, tying every block to its entry so one shared modal showed the right guidance for every block.',
    outcome: 'North Studio’s redesign received an honourable mention in Fast Company’s 2020 Innovation by Design Awards.',
    study: 'global-drug-development',
  },
]

export type Project = {
  name: string
  kind: string
  image: string
  /** The screenshot is a full page, taller than the frame, so it scrolls on hover. */
  scrolls?: boolean
  summary: string
  detail: string
  stack: string[]
  repo?: string
  live?: string
  /** Button text for the live link, when it isn't a demo of the project itself. */
  liveLabel?: string
  /** Shown under the frame, e.g. what the screenshot is of. */
  note?: string
  category: ProjectCategory
}

export type ProjectCategory = 'ai' | 'saas' | 'platform'

/** Work page groups, in display order. Projects with a case study appear with the case studies instead. */
export const projectCategories: { id: ProjectCategory; title: string; intro: string }[] = [
  {
    id: 'saas',
    title: 'SaaS and collaboration',
    intro: 'Multi-user products with roles, permissions and real-time features.',
  },
  {
    id: 'platform',
    title: 'Platforms and developer tools',
    intro: 'Foundations that other projects are built on.',
  },
  {
    id: 'ai',
    title: 'AI products',
    intro: 'AI features that are tested before they ship.',
  },
]

export const projects: Project[] = [
  {
    name: 'FarmHackAI',
    kind: 'Applied AI',
    image: farmhackai,
    summary: 'Suggests likely crop diseases and practical next steps from a photo and the symptoms a farmer reports.',
    detail:
      'Structured diagnostic workflows and evaluation cases test response quality, consistency and limitations, and compare model outputs. The interface is built for responsible use in African farming.',
    stack: ['Next.js', 'TypeScript', 'Gemini API', 'AI evals'],
    repo: 'https://github.com/mrseewhy/farm-hack-ai',
    live: 'https://farm-hack-ai.vercel.app',
    category: 'ai',
  },
  {
    name: 'Confluence',
    kind: 'Collaboration',
    image: confluence,
    scrolls: true,
    summary: 'Collaborative notes with live editing, nested folders and fine-grained sharing.',
    detail:
      'Collaborators see who else is viewing and get each other’s changes live. Notes and folders are shared as viewer or editor, enforced by row-level security in the database, not just the interface. Includes an activity log, admin dashboard, private media behind expiring links, and export to Markdown, HTML or JSON. Covered by unit, end-to-end and automated accessibility tests.',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase (Postgres, Realtime, Storage)', 'Vitest', 'Playwright'],
    repo: 'https://github.com/mrseewhy/confluence',
    live: 'https://confluence-91w.pages.dev/',
    category: 'saas',
  },
  {
    name: 'Handly',
    kind: 'SaaS',
    image: handly,
    scrolls: true,
    summary: 'Customer-support platform with AI triage and reply drafts that agents approve.',
    detail:
      'Separate customer and administrator dashboards, authenticated workflows and relational data models, with unit, database and Playwright end-to-end tests, plus an offline evaluation for the AI features.',
    stack: ['Next.js', 'Gemini API', 'Better Auth', 'Drizzle', 'PostgreSQL', 'Playwright'],
    repo: 'https://github.com/mrseewhy/handly',
    live: 'https://handly-nine.vercel.app',
    category: 'ai',
  },
]

export const stack = [
  {
    group: 'AI',
    items: ['Gemini API', 'Multimodal AI', 'Structured outputs', 'Evaluations', 'Model comparison'],
  },
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'SQL'] },
  {
    group: 'Frameworks',
    items: ['React', 'Next.js', 'TanStack Start', 'Node.js (Express)', 'Laravel', 'Django', 'FastAPI'],
  },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'Turso', 'Redis', 'Drizzle', 'Prisma', 'Supabase'] },
  { group: 'Backend', items: ['REST APIs', 'Authentication', 'RBAC', 'OAuth 2.0', 'JWT'] },
  { group: 'Infrastructure', items: ['Cloudflare', 'Vercel', 'AWS', 'Docker', 'Linux', 'Nginx', 'CI/CD'] },
]

export const earlier =
  'From 2016 to 2019 I built publishing platforms for Nigezie.tv, Orisun.tv and Isimbido.tv, led a team of six as head of web development at Bingreach Digital, and built a Laravel hotel-management system at Aster Digital.'

export type ClientWork = {
  name: string
  kind: string
  image: string
  /** One line: what the site is for. */
  summary: string
  /** Short stack or engineering note. */
  stack: string
  live: string
  /** Optional second link, e.g. the source of a framework the site runs on. */
  extra?: { label: string; href: string }
}

// Client platforms. Bigyard Digital descriptions follow the agency's own write-ups.
export const clientWork: ClientWork[] = [
  {
    name: 'Data Science Nigeria',
    kind: 'Nonprofit website',
    image: dsn,
    summary: 'Public site for an AI and data science nonprofit, serving over 100,000 visitors a month.',
    stack: 'WordPress, Sucuri firewall and CDN, page and Redis caching',
    live: 'https://www.datasciencenigeria.org/',
  },
  {
    name: 'K-Bright Homes',
    kind: 'Real estate platform',
    image: kbright,
    summary: 'Property listings for a Lagos real estate company, searchable by sale, rent and lease.',
    stack: 'TanStack Start, Cloudflare Workers',
    live: 'https://kbrighthomes.com/',
  },
  {
    name: 'Skills Sprint',
    kind: 'National programme',
    image: skillsprint,
    summary: 'Platform for a Google-backed digital skills programme across Nigeria.',
    stack: 'WordPress and Elementor, built for low bandwidth and any device',
    live: 'https://skillsprint.ng/',
  },
  {
    name: 'Equalyz AI',
    kind: 'AI company website',
    image: equalyz,
    summary: 'Website for a voice AI company building speech technology for African languages.',
    stack: 'WordPress, with the product story built around use cases',
    live: 'https://equalyz.ai/',
  },
  {
    name: 'Macwatson Photography',
    kind: 'Photography portfolio',
    image: macwatson,
    summary: 'Portfolio and print gallery for a Lagos photographer.',
    stack: 'Laravel, React, Inertia.js',
    live: 'https://www.macwatsonphotography.com/',
  },
  {
    name: 'Farms Empire',
    kind: 'Agriculture organisation',
    image: farmsempire,
    summary: 'Website for a communal-farming organisation working on food security in Africa.',
    stack: 'React, Cloudflare',
    live: 'https://farmsempire.com/',
  },
  {
    name: 'IWillVoteIn2027',
    kind: 'Civic web app',
    image: iwillvote,
    summary: 'Mobile-first pledge platform encouraging Nigerians to vote in 2027.',
    stack: 'React and Vite on Cloudflare: one action, built for sharing',
    live: 'https://iwillvotein2027.ng/',
  },
  {
    name: 'Unity Lifecare',
    kind: 'Disability support provider',
    image: unitylifecare,
    summary: 'Website and participant intake for an NDIS-registered disability support provider in Australia.',
    stack: 'Laravel, Livewire, Tailwind CSS',
    live: 'https://unitylifecare.com.au/',
  },
  {
    name: 'TAB HSE Services',
    kind: 'Health and safety consultancy',
    image: tabhse,
    summary: 'Website for a Nigerian health, safety and environment consultancy: services, training and consultation requests.',
    stack: 'React, Vite, Tailwind CSS, Cloudflare',
    live: 'https://tabhseservices.com/',
  },
]
