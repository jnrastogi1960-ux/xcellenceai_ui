
import React from 'react'

export default function Home() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 rounded-2xl shadow-xl p-8 overflow-hidden min-h-[340px] flex flex-col justify-center">
      <div className="absolute right-0 top-0 opacity-10 pointer-events-none select-none">
        <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="110" cy="110" r="100" stroke="#6366f1" strokeWidth="18" fill="none" />
        </svg>
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white drop-shadow mb-4 flex items-center gap-3">
        <span>Workspace Overview</span>
        <span className="text-indigo-500 dark:text-indigo-300 animate-pulse">⚡</span>
      </h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mb-6">
        You don’t need a team of data scientists to benefit from AI.<br/>
        <span className="font-semibold text-indigo-700 dark:text-indigo-200">Our mission is to democratize machine learning</span> — so every business can predict smarter.
      </p>
      <div className="flex flex-wrap gap-6 mt-4">
        <div className="bg-white dark:bg-gray-900 border border-indigo-100 dark:border-gray-800 rounded-xl shadow p-5 flex-1 min-w-[220px] hover:scale-105 transition-transform">
          <div className="text-3xl mb-2">📊</div>
          <div className="font-semibold text-indigo-700 dark:text-indigo-200">Upload Datasets</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Preview, clean, and explore your data</div>
        </div>
        <div className="bg-white dark:bg-gray-900 border border-indigo-100 dark:border-gray-800 rounded-xl shadow p-5 flex-1 min-w-[220px] hover:scale-105 transition-transform">
          <div className="text-3xl mb-2">🤖</div>
          <div className="font-semibold text-indigo-700 dark:text-indigo-200">AutoML Training</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Train models with one click</div>
        </div>
        <div className="bg-white dark:bg-gray-900 border border-indigo-100 dark:border-gray-800 rounded-xl shadow p-5 flex-1 min-w-[220px] hover:scale-105 transition-transform">
          <div className="text-3xl mb-2">📈</div>
          <div className="font-semibold text-indigo-700 dark:text-indigo-200">Visualize Results</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Charts, metrics, and insights</div>
        </div>
      </div>
    </section>
  )
}
