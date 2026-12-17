// This module is also imported by Vite. Keep it independent of browser and image imports.
export const siteUrl = 'https://olusegun-adeyemi.pages.dev'
const name = 'Olusegun Adeyemi'

function studyPage(slug: string, client: string, headline: string) {
  return { slug, client, headline, path: `/case-studies/${slug}` }
}

export const studies = {
  map: studyPage('global-drug-development', 'Global Drug Development Process Map', 'One shared dialog for seven phases of drug development'),
  tidy: studyPage('tidy-plan-managers', 'Tidy Plan Managers', 'Cutting participant onboarding from weeks to minutes'),
  confluence: studyPage('confluence', 'Confluence', 'Merging simultaneous edits to the same paragraph'),
  farm: studyPage('farmhackai', 'FarmHackAI', 'Testing crop advice in four languages'),
  handly: studyPage('handly-ai', 'Handly', 'What 32 tests revealed about AI support replies'),
  total: studyPage('total', 'Total', 'Moving 263 WordPress articles without breaking their links'),
  dsn: studyPage('data-science-nigeria', 'Data Science Nigeria', 'Restoring performance for 100,000+ monthly visitors'),
}

export const pages = [
  {
    path: '/', slug: 'home', title: `${name} · Lead software engineer`,
    description: 'Lead full-stack software engineer in Lagos. Ten years in production software, 30+ projects across five countries and recent work in applied AI.',
  },
  {
    path: '/work', slug: 'work', title: `Work · ${name}`,
    description: 'Explore my engineering case studies and client platforms, from collaborative editing to AI evaluation and production operations.',
  },
  ...Object.values(studies).map(({ path, slug, client, headline }) => ({
    path, slug, title: `${client} case study · ${name}`, description: `${headline}. An engineering case study by ${name}.`,
  })),
]

export const missingPage = {
  path: '/404', slug: 'home', title: `Page not found · ${name}`, description: 'This page does not exist.',
}

export function metadata(page: typeof missingPage) {
  const image = `${siteUrl}/share/${page.slug}.jpg`
  return {
    description: page.description,
    'og:title': page.title,
    'og:description': page.description,
    'og:image': image,
    'og:image:alt': page.title,
    'twitter:title': page.title,
    'twitter:description': page.description,
    'twitter:image': image,
  }
}
