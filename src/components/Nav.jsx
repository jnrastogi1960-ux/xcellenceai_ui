import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <nav className='bg-white dark:bg-gray-900 shadow transition-colors'>
      <div className='max-w-6xl mx-auto px-4 py-4 flex items-center justify-between'>
        <div>
          <Link to='/' className='text-2xl font-bold text-indigo-600 dark:text-indigo-300'>XcellenceAI</Link>
          <span className='ml-2 text-sm text-gray-500 dark:text-gray-300'>xcellenceai.com</span>
        </div>
        <div className='space-x-4 flex items-center'>
          <button
            aria-label='Toggle theme'
            className='px-2 py-1 rounded border dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 text-gray-700 bg-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors'
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
          </button>
          <Link to='/auth' className='px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors'>Sign in / Up</Link>
          <Link to='/dashboard' className='px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'>Dashboard</Link>
          <Link to='/contact' className='px-4 py-2 border rounded hover:bg-indigo-50 dark:hover:bg-gray-800 transition-colors'>Contact</Link>
        </div>
      </div>
    </nav>
  )
}