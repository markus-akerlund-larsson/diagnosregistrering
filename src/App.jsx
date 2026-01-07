import { useState } from 'react'
import SubmissionTab from './components/SubmissionTab.jsx'
import CancerRegistration from './components/CancerRegistration.jsx'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Inmatning')
  const [patient, setPatient] = useState({ id: 1, name: '', diagnoses: [], treatments: [], ecog_statuses: [] })
  const [diagnosis, setDiagnosis] = useState({ date: '', basis: '' })
  const [ecogEntries, setEcogEntries] = useState([{ date: '', status: '' }])
  const [treatmentEntries, setTreatmentEntries] = useState([{ type: '', date: '', surgeryCodes: [] }])

  return (
    <div className="App">
        <div className="tabs">
            <button 
                className={activeTab === 'Inmatning' ? 'active' : ''} 
                onClick={() => setActiveTab('Inmatning')}
            >
                Inmatning
            </button>
            <button 
                className={activeTab === 'Canceranmälan' ? 'active' : ''} 
                onClick={() => setActiveTab('Canceranmälan')}
            >
                Canceranmälan
            </button>
        </div>
        <div className="tab-content">
            {activeTab === 'Inmatning' && (
                <SubmissionTab 
                    patient={patient} 
                    setPatient={setPatient}
                    diagnosis={diagnosis}
                    setDiagnosis={setDiagnosis}
                    ecogEntries={ecogEntries}
                    setEcogEntries={setEcogEntries}
                    treatmentEntries={treatmentEntries}
                    setTreatmentEntries={setTreatmentEntries}
                />
            )}
            {activeTab === 'Canceranmälan' && <CancerRegistration />}
        </div>
    </div>
  )
}

export default App
