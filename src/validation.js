export function SurgeryCodeValid(code) {
    if (code.length !== 6) return false;
    if (!/^[A-Z]{2}/.test(code)) return false;
    if (!/\d{4}$/.test(code)) return false;
    return true;
}

export function ecogStatusValid(ecog) {
    return ecog.date && ecog.status !== ''
}

export function treatmentValid(treatment) {
    return treatment.date && treatment.type !== ''
}

export function patientValid(patient) {
    return patient.name !== ''
}

export function diagnosisValid(diagnosis) {
    return diagnosis.date && diagnosis.basis !== ''
}