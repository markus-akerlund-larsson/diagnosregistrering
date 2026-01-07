import {diagnosisValid} from "../validation.js";

export default function DiagnosisForm({ diagnosis, setDiagnosis }) {
    const basisOptions = ["PAD", "cytologi", "röntgen", "klinisk undersökning"]

    return (
        <div className="form-card">
            <h3>Diagnos</h3>
            <div className="form-group">
                <label>Datum: </label>
                <input
                    type="date"
                    value={diagnosis.date}
                    onChange={(e) => setDiagnosis({...diagnosis, date: e.target.value})}
                />
            </div>
            <div className="form-group">
                <label>Grund: </label>
                <select
                    value={diagnosis.basis}
                    onChange={(e) => setDiagnosis({...diagnosis, basis: e.target.value})}
                >
                    <option value="">Välj grund...</option>
                    {basisOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            </div>
            {!diagnosisValid(diagnosis) && (
                <div className="error-message">
                    Diagnosen måste ha ett datum och en grund
                </div>
            )}
        </div>
    )
}
