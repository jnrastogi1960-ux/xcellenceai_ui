
import React, {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useLoading } from '../components/LoadingContext'
const API = import.meta.env.VITE_API_BASE_URL || ''

export default function OTPVerify(){
  const [form,setForm] = useState({email:'', otp:''})
  const nav = useNavigate()
  const { setLoading } = useLoading();
  async function submit(e){
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post(`${API}/api/verify/otp`, form)
      // after verify go to dashboard
      nav('/dashboard')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className='max-w-md mx-auto mt-12 bg-white p-6 rounded shadow'>
      <h3 className='text-xl font-semibold'>OTP Verify</h3>
      <form onSubmit={submit} className='space-y-3 mt-4'>
        <input required placeholder='Email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className='w-full p-2 border rounded' />
        <input required placeholder='OTP' value={form.otp} onChange={e=>setForm({...form,otp:e.target.value})} className='w-full p-2 border rounded' />
        <button className='px-4 py-2 bg-indigo-600 text-white rounded'>Verify</button>
      </form>
    </div>
  )
}
