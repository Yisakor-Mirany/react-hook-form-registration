import { useState } from 'react'
import RegistrationForm from './components/RegistrationForm/RegistrationForm'
import SuccessMessage from './components/SuccessMessage/SuccessMessage'
import './App.css'

export default function App() {
  // Only tracks whether submission succeeded — NOT form field values
  const [submittedData, setSubmittedData] = useState(null)

  function handleSuccess(data) {
    setSubmittedData(data)
  }

  function handleReset() {
    setSubmittedData(null)
  }

  return (
    <main className="app-layout">
      <div className="app-header">
        <h1 className="app-title">Create your account</h1>
        <p className="app-subtitle">React Hook Form · Uncontrolled · Performant</p>
      </div>

      {submittedData ? (
        <SuccessMessage data={submittedData} onReset={handleReset} />
      ) : (
        <RegistrationForm onSuccess={handleSuccess} />
      )}
    </main>
  )
}
