
import React, {useState} from 'react'
import axios from 'axios'
import { Link, Routes, Route, useNavigate } from 'react-router-dom'
import { useLoading } from '../components/LoadingContext'

const API = import.meta.env.VITE_API_BASE_URL || ''

function OrgSignup(){
  const [form, setForm] = useState({name:'', bussiness_email:'', password_hash:'', company_name:'', address:'', phone:''})
  const nav = useNavigate()
  const { setLoading } = useLoading();
  async function submit(e){
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post(`${API}/api/signup/organization`, form)
      nav('/otp-verify')
    } finally {
      setLoading(false)
    }
  }
  return (
    <form onSubmit={submit} className='space-y-5 animate-fade-in bg-white/80 dark:bg-gray-900/80 p-6 rounded-xl shadow-xl backdrop-blur'>
      <h3 className='text-2xl font-bold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-2'>
        <span>Organization Signup</span>
        <span className="text-indigo-400 animate-bounce">🏢</span>
      </h3>
      <input required placeholder='Name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <input required placeholder='Business Email' value={form.bussiness_email} onChange={e=>setForm({...form,bussiness_email:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <input required placeholder='Password' type='password' value={form.password_hash} onChange={e=>setForm({...form,password_hash:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <button className='w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow transition'>Sign up</button>
    </form>
  )
}

function OrgLogin(){
  const [form, setForm] = useState({email:'', password_hash:''})
  const nav = useNavigate()
  const { setLoading } = useLoading();
  async function submit(e){
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post(`${API}/api/login/organization`, form)
      // expect token or session; for scaffold we store in localStorage
      localStorage.setItem('auth', JSON.stringify({type:'org', token: res.data?.token || 'demo'}))
      nav('/dashboard')
    } finally {
      setLoading(false)
    }
  }
  return (
    <form onSubmit={submit} className='space-y-5 animate-fade-in bg-white/80 dark:bg-gray-900/80 p-6 rounded-xl shadow-xl backdrop-blur'>
      <h3 className='text-2xl font-bold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-2'>
        <span>Organization Login</span>
        <span className="text-indigo-400 animate-bounce">🔑</span>
      </h3>
      <input required placeholder='Email' type='email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <input required placeholder='Password' type='password' value={form.password_hash} onChange={e=>setForm({...form,password_hash:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <button className='w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow transition'>Login</button>
    </form>
  )
}

function UserSignup(){
  const [form, setForm] = useState({name:'', email:'', password_hash:'', org_id:''})
  const nav = useNavigate()
  async function submit(e){
    e.preventDefault()
    await axios.post(`${API}/api/signup/user`, form)
    nav('/otp-verify')
  }
  return (
    <form onSubmit={submit} className='space-y-5 animate-fade-in bg-white/80 dark:bg-gray-900/80 p-6 rounded-xl shadow-xl backdrop-blur'>
      <h3 className='text-2xl font-bold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-2'>
        <span>User Signup</span>
        <span className="text-indigo-400 animate-bounce">👤</span>
      </h3>
      <input required placeholder='Name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <input required placeholder='Email' type='email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <input required placeholder='Password' type='password' value={form.password_hash} onChange={e=>setForm({...form,password_hash:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <input placeholder='Org Id (optional)' value={form.org_id} onChange={e=>setForm({...form,org_id:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <button className='w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow transition'>Sign up</button>
    </form>
  )
}

function UserLogin(){
  const [form, setForm] = useState({email:'', password_hash:''})
  const nav = useNavigate()
  async function submit(e){
    e.preventDefault()
    const res = await axios.post(`${API}/api/login/user`, form)
    localStorage.setItem('auth', JSON.stringify({type:'user', token: res.data?.token || 'demo'}))
    nav('/dashboard')
  }
  return (
    <form onSubmit={submit} className='space-y-5 animate-fade-in bg-white/80 dark:bg-gray-900/80 p-6 rounded-xl shadow-xl backdrop-blur'>
      <h3 className='text-2xl font-bold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-2'>
        <span>User Login</span>
        <span className="text-indigo-400 animate-bounce">🔑</span>
      </h3>
      <input required placeholder='Email' type='email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <input required placeholder='Password' type='password' value={form.password_hash} onChange={e=>setForm({...form,password_hash:e.target.value})} className='w-full p-3 border rounded focus:ring-2 focus:ring-indigo-400 transition' />
      <button className='w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow transition'>Login</button>
    </form>
  )
}

export default function Auth(){
  return (
    <div className='max-w-5xl mx-auto mt-12 p-6 grid md:grid-cols-2 gap-8 items-center'>
      <div className='bg-white/90 dark:bg-gray-900/90 p-8 rounded-2xl shadow-2xl animate-fade-in backdrop-blur-lg'>
        <Routes>
          <Route path='/' element={<div className='space-y-6'>
            <h2 className='text-3xl font-extrabold mb-2 text-indigo-700 dark:text-indigo-300 flex items-center gap-2'>
              <span>Authentication Required</span>
              <span className="text-indigo-400 animate-bounce">🔒</span>
            </h2>
            <p className='text-base text-gray-600 dark:text-gray-300 mb-4'>Sign up or log in to access your workspace and AutoML features.</p>
            <div className='grid gap-4'>
              <Link to='org/signup' className='p-3 border rounded-lg font-semibold text-indigo-700 dark:text-indigo-200 hover:bg-indigo-50 dark:hover:bg-gray-800 transition'>Organization Signup</Link>
              <Link to='org/login' className='p-3 border rounded-lg font-semibold text-indigo-700 dark:text-indigo-200 hover:bg-indigo-50 dark:hover:bg-gray-800 transition'>Organization Login</Link>
              <Link to='user/signup' className='p-3 border rounded-lg font-semibold text-indigo-700 dark:text-indigo-200 hover:bg-indigo-50 dark:hover:bg-gray-800 transition'>User Signup</Link>
              <Link to='user/login' className='p-3 border rounded-lg font-semibold text-indigo-700 dark:text-indigo-200 hover:bg-indigo-50 dark:hover:bg-gray-800 transition'>User Login</Link>
            </div>
          </div>} />
          <Route path='org/signup' element={<OrgSignup/>} />
          <Route path='org/login' element={<OrgLogin/>} />
          <Route path='user/signup' element={<UserSignup/>} />
          <Route path='user/login' element={<UserLogin/>} />
        </Routes>
      </div>
      <div className='relative h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 via-indigo-400 to-blue-400 text-white p-8 rounded-2xl shadow-xl overflow-hidden min-h-[420px]'>
        <svg className='absolute -top-10 -right-10 opacity-20' width='220' height='220' viewBox='0 0 220 220' fill='none'><circle cx='110' cy='110' r='100' stroke='white' strokeWidth='18' fill='none' /></svg>
        <h3 className='text-2xl font-bold mb-2 drop-shadow'>Why XcellenceAI?</h3>
        <p className='mt-3 text-base max-w-xs drop-shadow'>Fast, reliable AutoML for classification workflows. Designed for teams and enterprises. Secure, scalable, and easy to use.</p>
        <div className='mt-8'>
          <Link to='/' className='underline text-white/90 hover:text-white font-semibold transition'>Back to home</Link>
        </div>
        <div className='absolute bottom-4 right-4 opacity-40 text-6xl select-none pointer-events-none'>🤖</div>
      </div>
    </div>
  )
}
