import React, {useState} from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_BASE_URL || ''

export default function Train(){
  const [file, setFile] = useState(null)
  const [target_col, setTarget] = useState('')
  const [n_iter, setNIter] = useState(20)
  const [scoring, setScoring] = useState('f1')
  const [save_name, setSaveName] = useState('automl_best.joblib')
  const [receiver_email, setReceiver] = useState('')

  async function submit(e){
    e.preventDefault()
    if(!file){ alert('Please choose a CSV file'); return }
    const fd = new FormData()
    fd.append('file', file)
    fd.append('target_col', target_col)
    fd.append('n_iter', String(n_iter))
    fd.append('scoring', scoring)
    fd.append('save_name', save_name)
    fd.append('receiver_email', receiver_email)

    const res = await axios.post(`${API}/automl/train`, fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (p) => console.log('upload', p)
    })
    alert('Training started: ' + (res.data?.message || 'ok'))
  }

  return (
    <div className='bg-white p-6 rounded shadow'>
      <h3 className='text-xl font-semibold'>Train AutoML (Classification)</h3>
      <form onSubmit={submit} className='mt-4 space-y-3'>
        <div>
          <label className='block text-sm'>CSV File</label>
          <input required type='file' accept='.csv' onChange={e=>setFile(e.target.files[0])} />
        </div>
        <div>
          <label className='block text-sm'>Target column</label>
          <input required className='w-full p-2 border rounded' value={target_col} onChange={e=>setTarget(e.target.value)} placeholder='e.g. label' />
        </div>
        <div className='grid grid-cols-3 gap-3'>
          <input className='p-2 border rounded' value={n_iter} onChange={e=>setNIter(Number(e.target.value))} />
          <input className='p-2 border rounded' value={scoring} onChange={e=>setScoring(e.target.value)} />
          <input className='p-2 border rounded' value={save_name} onChange={e=>setSaveName(e.target.value)} />
        </div>
        <div>
          <label className='block text-sm'>Receiver email (for notification)</label>
          <input required className='w-full p-2 border rounded' value={receiver_email} onChange={e=>setReceiver(e.target.value)} placeholder='you@company.com' />
        </div>
        <button className='px-4 py-2 bg-indigo-600 text-white rounded'>Start training</button>
      </form>
    </div>
  )
}
