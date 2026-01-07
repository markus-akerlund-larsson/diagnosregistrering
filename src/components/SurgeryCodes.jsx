import { SurgeryCodeValid } from '../validation.js'

export default function SurgeryCodes({ surgeryCodes, onChange }) {
    const addSurgeryCode = () => {
        onChange([...(surgeryCodes || []), ''])
    }

    const updateSurgeryCode = (index, value) => {
        const newCodes = [...(surgeryCodes || [])]
        newCodes[index] = value
        onChange(newCodes)
    }

    const removeSurgeryCode = (index) => {
        onChange((surgeryCodes || []).filter((_, i) => i !== index))
    }

    return (
        <div className="surgery-codes-section">
            {(surgeryCodes || []).map((code, codeIndex) => (
                <div key={codeIndex} className="surgery-code-container">
                    <div className="form-group surgery-code-entry">
                        <label>Operationskod {codeIndex + 1}: </label>
                        <input
                            type="text"
                            value={code}
                            onChange={(e) => updateSurgeryCode(codeIndex, e.target.value)}
                            placeholder="AB1234"
                        />
                        <button className="remove-button" onClick={() => removeSurgeryCode(codeIndex)}>Ta bort</button>
                    </div>
                    {!SurgeryCodeValid(code) && (
                        <div className="error-message">
                            Operationskoden måste bestå av två bokstäver A–Z följt av fyra siffror
                        </div>
                    )}
                </div>
            ))}
            <div className="form-group">
                <label></label>
                <button onClick={addSurgeryCode}>Lägg till operationskod</button>
            </div>
        </div>
    )
}
