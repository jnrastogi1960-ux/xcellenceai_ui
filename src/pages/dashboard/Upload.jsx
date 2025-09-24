import React, {useState} from 'react'
import Papa from 'papaparse'
import { useLoading } from '../../components/LoadingContext'

export default function Upload() {
  const [data, setData] = useState(null)
  const [columns, setColumns] = useState([])
  const { setLoading } = useLoading();
  function onFile(e){
    const f = e.target.files[0]
    if(!f) return
    setLoading(true)
    Papa.parse(f, {
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        setData(results.data.slice(0,200)) // limit preview rows
        setColumns(results.meta.fields || [])
        setLoading(false)
      },
      error: () => setLoading(false)
    })
  }
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg transition-colors">
      <h3 className="text-2xl font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
        <span>Datasets</span>
        <span className="inline-block animate-bounce text-indigo-400">📊</span>
      </h3>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Upload a CSV to preview and visualize.</p>
      <div className="mt-4">
        <input type="file" accept=".csv" onChange={onFile} className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition-colors" />
      </div>
      {data && (
        <div className="mt-6">
          <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
            Preview <span className="text-xs text-gray-400">(first {data.length} rows)</span>
          </h4>
          <div className="overflow-auto border rounded-xl shadow-inner bg-white dark:bg-gray-800">
            <table className="min-w-full text-sm border-separate border-spacing-y-1">
              <thead className="bg-indigo-50 dark:bg-gray-700 sticky top-0 z-10">
                <tr>
                  {columns.map((c) => (
                    <th key={c} className="px-3 py-2 text-left font-semibold text-indigo-700 dark:text-indigo-200 sticky top-0 bg-inherit">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr
                    key={i}
                    className={
                      `transition-colors group ${i % 2 ? 'bg-white dark:bg-gray-900' : 'bg-indigo-50 dark:bg-gray-800'} hover:bg-indigo-100 dark:hover:bg-indigo-900`}
                  >
                    {columns.map((col) => (
                      <td key={col} className="px-3 py-2 whitespace-nowrap group-hover:font-semibold transition-all">{String(row[col] ?? '')}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
