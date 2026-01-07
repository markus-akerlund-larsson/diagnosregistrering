import {patientValid} from "../validation.js";

export default function PatientForm({ patient, setPatient }) {
    return (
        <div className="form-card">
            <h3>Patient</h3>
            <div className="form-group">
                <label>Namn: </label>
                <input
                    type="text"
                    value={patient.name}
                    onChange={(e) => setPatient({...patient, name: e.target.value})}
                    placeholder="Patientens namn"
                />
            </div>
            {!patientValid(patient) && (
                <div className="error-message">
                    Patienten måste ha ett namn
                </div>
            )}
        </div>
    )
}
