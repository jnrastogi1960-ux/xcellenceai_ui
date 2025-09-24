
import React, { useState } from 'react'
import axios from 'axios'


const API = import.meta.env.VITE_API_BASE_URL || ''

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post(`${API}/contact/send_query`, form)
      setSent(true)
    } catch (err) {
      setError('Failed to send message. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-16 bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl animate-fade-in">
      <h2 className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-300 mb-4 flex items-center gap-2">
        <span>Contact Us</span>
        <span className="text-indigo-400 animate-bounce">✉️</span>
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">Have a question or want to get in touch? Fill out the form below and our team will respond as soon as possible.</p>
      {sent ? (
        <div className="text-green-600 dark:text-green-400 font-semibold text-lg py-8 text-center">Thank you for contacting us! We'll get back to you soon.</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="name"
            required
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition bg-white dark:bg-gray-800"
            disabled={loading}
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition bg-white dark:bg-gray-800"
            disabled={loading}
          />
          <textarea
            name="message"
            required
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition bg-white dark:bg-gray-800"
            disabled={loading}
          />
          {error && <div className="text-red-600 dark:text-red-400 text-sm">{error}</div>}
          <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow transition disabled:opacity-60" disabled={loading}>{loading ? 'Sending...' : 'Send Message'}</button>
        </form>
      )}
    </div>
  )
}
