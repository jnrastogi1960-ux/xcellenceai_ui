import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import OTPVerify from './pages/OTPVerify'
import Contact from './pages/Contact'

import Nav from './components/Nav'
import Spinner from './components/Spinner'
import { useLoading } from './components/LoadingContext'


export default function App() {
  const { loading } = useLoading();
  // Simple auth check
  function RequireAuth({ children }) {
    const isAuthed = Boolean(localStorage.getItem('auth'));
    const location = useLocation();
    if (!isAuthed) {
      return <Navigate to="/auth" state={{ from: location }} replace />;
    }
    return children;
  }
  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors'>
      {loading && <Spinner />}
      <Nav />
      <Routes>
        <Route path='/' element={<Landing/>} />
        <Route path='/auth/*' element={<Auth/>} />
        <Route path='/otp-verify' element={<OTPVerify/>} />
        <Route path='/dashboard/*' element={
          <RequireAuth>
            <Dashboard/>
          </RequireAuth>
        } />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </div>
  )
}
