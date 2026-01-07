import PatientForm from './PatientForm.jsx'
import DiagnosisForm from './DiagnosisForm.jsx'
import TreatmentForm from './TreatmentForm.jsx'
import EcogForm from './EcogForm.jsx'
import {diagnosisValid, ecogStatusValid, patientValid, SurgeryCodeValid, treatmentValid} from '../validation.js'

export default function SubmissionTab({ patient, setPatient, diagnosis, setDiagnosis, ecogEntries, setEcogEntries, treatmentEntries, setTreatmentEntries }) {
    const allSurgeryCodesValid = treatmentEntries.every(t =>
        !t.surgeryCodes || t.surgeryCodes.every(code => SurgeryCodeValid(code))
    );
    const allTreatmentsValid = treatmentEntries.every(treatmentValid);
    const allEcogValid = ecogEntries.every(ecogStatusValid);

    const allInputsValid =
        patientValid(patient)
        && diagnosisValid(diagnosis)
        && allSurgeryCodesValid
        && allTreatmentsValid
        && allEcogValid;

    return (
        <div className="Form">
            <PatientForm patient={patient} setPatient={setPatient} />
            <DiagnosisForm diagnosis={diagnosis} setDiagnosis={setDiagnosis} />
            <TreatmentForm treatmentEntries={treatmentEntries} setTreatmentEntries={setTreatmentEntries} />
            <EcogForm ecogEntries={ecogEntries} setEcogEntries={setEcogEntries} />

            <button disabled={!allInputsValid} onClick={() => {
                const updatedPatient = {
                    id: patient.id,
                    name: patient.name,
                    diagnoses: [diagnosis],
                    ecogStatuses: ecogEntries,
                    treatments: treatmentEntries
                };
                
                setPatient(updatedPatient);
                window.inca = updatedPatient;
                console.log(window.inca);
            }}>Spara</button>

        </div>
    )
}
