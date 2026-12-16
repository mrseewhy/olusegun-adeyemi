import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import './index.css'
import App from './App.tsx'
import WorkPage from './WorkPage.tsx'
import { Missing, Root, StudyPage } from './routes.tsx'

// Every page is also served as its own HTML file (see vite.config.ts), so a direct
// visit or a refresh works. Once loaded, links move between pages without a reload.
const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { path: '/', element: <App /> },
      { path: '/work', element: <WorkPage /> },
      // Case studies now live on the Work page; keep old links working.
      { path: '/case-studies', element: <Navigate to="/work" replace /> },
      { path: '/case-studies/:slug', element: <StudyPage /> },
      { path: '*', element: <Missing /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
