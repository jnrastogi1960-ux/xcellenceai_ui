import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <main className="max-w-6xl mx-auto mt-12 px-4">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white drop-shadow-lg">
            XcellenceAI <span className="text-indigo-600 dark:text-indigo-300">— AutoML for Org</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Xcellance-AI going to Makes faster than 3x your works<span className="font-semibold text-indigo-700 dark:text-indigo-200"> We are Saas</span>Product.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/auth" className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-colors">Get started</Link>
            <a href="#features" className="px-6 py-3 border rounded-lg bg-white dark:bg-gray-900 dark:border-gray-700 hover:bg-indigo-50 dark:hover:bg-gray-800 transition-colors">Learn more</a>
          </div>
        </div>
        <div>
          <div className="rounded-2xl bg-white dark:bg-gray-900 shadow-lg p-6 border border-indigo-100 dark:border-gray-800 animate-fade-in">
            <h3 className="text-xl font-semibold text-indigo-700 dark:text-indigo-200 flex items-center gap-2">
              Dataset preview <span className="text-2xl animate-pulse">📊</span>
            </h3>
            <div className="mt-4 text-sm text-gray-600 dark:text-gray-300">
              Upload CSV in the dashboard to see a preview and basic visualizations.
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow border border-indigo-50 dark:border-gray-800 hover:scale-105 hover:shadow-xl transition-transform group">
          <h4 className="font-semibold text-indigo-700 dark:text-indigo-200 flex items-center gap-2">Dataset management <span className="text-lg">🗂️</span></h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Upload, preview, and visualize CSVs.</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow border border-indigo-50 dark:border-gray-800 hover:scale-105 hover:shadow-xl transition-transform group">
          <h4 className="font-semibold text-indigo-700 dark:text-indigo-200 flex items-center gap-2">AutoML training <span className="text-lg">🤖</span></h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Train classification models with configurable scoring and iterations.</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow border border-indigo-50 dark:border-gray-800 hover:scale-105 hover:shadow-xl transition-transform group">
          <h4 className="font-semibold text-indigo-700 dark:text-indigo-200 flex items-center gap-2">Blogs<span className="text-lg">🏢</span></h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Latest News and AI Gneeration.</p>
        </div>
      </section>
    </main>
  )
}
