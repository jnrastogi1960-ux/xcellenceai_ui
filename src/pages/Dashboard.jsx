

import React from 'react'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import Upload from './dashboard/Upload'
import Train from './dashboard/Train'
import Home from './dashboard/Home'
import { icons } from '../components/MaterialIcons'

const steps = [
  { label: 'Overview', path: '', icon: icons.overview },
  { label: 'Datasets', path: 'upload', icon: icons.dataset },
  { label: 'AutoML', path: 'train', icon: icons.automl },
]

export default function Dashboard() {
  const nav = useNavigate()
  const location = useLocation()
  function logout() {
    localStorage.removeItem('auth')
    nav('/')
  }

  // Determine active step

  // Compute active step robustly
  const dashboardBase = location.pathname.replace(/\/+/g, '/').replace(/\/$/, '')
  const activeStep = steps.findIndex(s => {
    if (s.path === '') return dashboardBase === '/dashboard';
    return dashboardBase.endsWith('/' + s.path);
  });

  return (
    <div className="min-h-[80vh] max-w-7xl mx-auto mt-8 px-2 md:px-6">
      {/* Topbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">AutoML</span>
          <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 px-2 py-1 rounded font-semibold ml-2">version V1</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded shadow hover:bg-red-600 transition-colors">Logout</button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
            <span role="img" aria-label="User">{icons.user}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="w-60 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 rounded-2xl shadow-lg p-6 flex flex-col gap-2 min-h-[420px]">
          <div className="mb-4 text-lg font-bold text-gray-900 dark:text-white tracking-tight">Workspace</div>
          <nav className="flex flex-col gap-2">
            {steps.map((step, i) => (
              <Link
                key={step.path}
                to={step.path === '' ? '.' : step.path}
                aria-current={activeStep === i ? 'page' : undefined}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-3
                  ${activeStep === i ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 shadow ring-2 ring-blue-400 dark:ring-blue-700' : 'text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800'}`}
              >
                <span className="w-6 h-6">{step.icon}</span>
                <span>{step.label}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main content with horizontal stepper */}
        <main className="flex-1">
          {/* Horizontal Stepper */}
          <div className="flex items-center gap-0 mb-8 px-2">
            {steps.map((step, i) => (
              <React.Fragment key={step.path}>
                <div className={`flex flex-col items-center gap-1 ${i < activeStep ? 'opacity-60' : ''}`}>
                  <div className={`w-10 h-10 flex items-center justify-center rounded-full border-2 mb-1
                    ${i === activeStep ? 'border-blue-600 bg-blue-600 text-white' : 'border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-blue-700 dark:text-blue-200'}`}
                  >
                    <span className="w-6 h-6">{step.icon}</span>
                  </div>
                  <span className={`text-xs font-semibold ${i === activeStep ? 'text-blue-700 dark:text-blue-200' : 'text-gray-500 dark:text-gray-400'}`}>{step.label}</span>
                </div>
                {i < steps.length - 1 && <div className="flex-1 h-0.5 bg-blue-100 dark:bg-gray-800 mx-2" />}
              </React.Fragment>
            ))}
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 min-h-[340px]">
            <Routes>
              <Route path='' element={<Home />} />
              <Route path='upload' element={<Upload />} />
              <Route path='train' element={<Train />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}
