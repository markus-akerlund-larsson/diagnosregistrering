import {ecogStatusValid} from "../validation.js";

export default function EcogForm({ ecogEntries, setEcogEntries }) {
    const newEntry = () => {
        setEcogEntries([...ecogEntries, { date: '', status: '' }])
    }

    const updateDate = (index, date) => {
        const entries = [...ecogEntries]
        entries[index].date = date
        setEcogEntries(entries)
    }

    const updateStatus = (index, status) => {
        const entries = [...ecogEntries]
        let val = status
        if (status !== '') {
            const num = parseInt(status, 10)
            if (!isNaN(num)) {
                val = Math.max(0, Math.min(5, num)).toString()
            }
        }
        entries[index].status = val
        setEcogEntries(entries)
    }

    const removeEntry = (index) => {
        const entries = ecogEntries.filter((_, i) => i !== index)
        setEcogEntries(entries)
    }

    return (
        <div className="form-card">
            <h3>ECOG Status</h3>
            {ecogEntries.map((entry, index) => (
                <div key={index} className="multi-entry">
                    <div className="form-group">
                        <label>Datum: </label>
                        <input
                            type="date"
                            value={entry.date}
                            onChange={(e) => updateDate(index, e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Status: </label>
                        <input
                            type="number"
                            value={entry.status}
                            min="0"
                            max="5"
                            onChange={(e) => updateStatus(index, e.target.value)}
                        />
                    </div>
                    {!ecogStatusValid(entry) && (
                        <div className="error-message">
                            ECOG måste ha ett datum och en status
                        </div>
                    )}
                </div>
            ))}
            <span className="button-group">
                <button onClick={newEntry}>+</button>
                <button onClick={() => removeEntry(ecogEntries.length - 1)}>-</button>
            </span>
        </div>
    )
}
