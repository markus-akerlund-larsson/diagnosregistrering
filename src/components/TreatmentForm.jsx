import { treatmentValid } from '../validation.js'
import SurgeryCodes from './SurgeryCodes.jsx'

export default function TreatmentForm({ treatmentEntries, setTreatmentEntries }) {
    const typeOptions = ["kirurgi", "cytostatikabehandling", "strålbehandling"]

    const newEntry = () => {
        setTreatmentEntries([...treatmentEntries, { type: '', date: '', surgeryCodes: [] }])
    }

    const updateSurgeryCodes = (index, surgeryCodes) => {
        const entries = [...treatmentEntries]
        entries[index].surgeryCodes = surgeryCodes
        setTreatmentEntries(entries)
    }

    const updateType = (index, type) => {
        const entries = [...treatmentEntries]
        entries[index].type = type
        setTreatmentEntries(entries)
    }

    const updateDate = (index, date) => {
        const entries = [...treatmentEntries]
        entries[index].date = date
        setTreatmentEntries(entries)
    }

    const removeEntry = (index) => {
        const entries = treatmentEntries.filter((_, i) => i !== index)
        setTreatmentEntries(entries)
    }

    return (
        <div className="form-card">
            <h3>Behandlingar</h3>
            {treatmentEntries.map((entry, index) => (
                <div key={index} className="multi-entry">
                    <div className="form-group">
                        <label>Typ: </label>
                        <select
                            value={entry.type}
                            onChange={(e) => updateType(index, e.target.value)}
                        >
                            <option value="">Välj typ...</option>
                            {typeOptions.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Datum: </label>
                        <input
                            type="date"
                            value={entry.date}
                            onChange={(e) => updateDate(index, e.target.value)}
                        />
                    </div>
                    {!treatmentValid(entry) && (
                        <div className="error-message">
                            Behandlingen måste ha ett datum och en typ
                        </div>
                    )}
                    {entry.type === 'kirurgi' && (
                        <SurgeryCodes
                            surgeryCodes={entry.surgeryCodes}
                            onChange={(newCodes) => updateSurgeryCodes(index, newCodes)}
                        />
                    )}
                </div>
            ))}
            <span className="button-group">
                <button onClick={newEntry}>+</button>
                <button onClick={() => removeEntry(treatmentEntries.length - 1)}>-</button>
            </span>
        </div>
    )
}
