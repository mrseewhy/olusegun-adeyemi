import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CaseStudy from './CaseStudy.tsx'
import { caseStudies } from './caseStudies.ts'
import WorkPage from './WorkPage.tsx'

// A handful of pages: a path lookup is all the routing needed.
// Anything unknown falls back to the homepage.
function pageFor(path: string) {
  if (path === '/work') return <WorkPage />
  if (path === '/case-studies') {
    // Case studies now live on the Work page; keep old links working.
    window.history.replaceState(null, '', '/work')
    return <WorkPage />
  }
  const study = caseStudies.find((c) => c.path === path)
  if (study) return <CaseStudy study={study} />
  return <App />
}

const path = window.location.pathname.replace(/\/$/, '') || '/'

createRoot(document.getElementById('root')!).render(<StrictMode>{pageFor(path)}</StrictMode>)
