import { useState, useEffect } from 'react'
import api from '../services/api'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9876/api'

export default function BackendTest() {
  const [status, setStatus] = useState('Testing...')
  const [error, setError] = useState(null)

  useEffect(() => {
    const testConnection = async () => {
      try {
        // Use the same base URL as the API service, but without /api
        const baseUrl = API_BASE_URL.replace('/api', '')
        const response = await fetch(`${baseUrl}/`)
        const data = await response.json()
        setStatus(`✅ Backend Connected: ${data.message}`)
        setError(null)
      } catch (err) {
        setError(`❌ Backend Connection Failed: ${err.message}`)
        setStatus('Connection Failed')
      }
    }

    testConnection()
  }, [])

  return (
    <div className="fixed bottom-4 right-4 bg-white border rounded-lg p-3 shadow-lg text-sm">
      <div className="font-medium">Backend Status:</div>
      <div className={error ? 'text-red-600' : 'text-green-600'}>
        {error || status}
      </div>
    </div>
  )
}