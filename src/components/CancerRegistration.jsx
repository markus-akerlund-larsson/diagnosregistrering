export default function CancerRegistration() {
    const patient = window.inca;
    const diagnosisDate = patient?.diagnoses?.[0]?.date || 'Saknas';
    const ecogValues = patient?.ecogStatuses?.map(s => s.status) || [];
    const maxEcog = ecogValues.length > 0 ? Math.max(...ecogValues) : 'Saknas';

    return (
        <div className="form-card">
            <h3>Canceranmälan</h3>
            <div className="form-group">
                <label>Diagnosdatum: </label>
                <span>{diagnosisDate}</span>
            </div>
            <div className="form-group">
                <label>Högsta ECOG: </label>
                <span>{maxEcog}</span>
            </div>
        </div>
    )
}
