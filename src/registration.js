class Patient {
    constructor(id, name, diagnoses = [], treatments = [], ECOG_statuses = []) {
        this.id = id;
        this.name = name;
        this.diagnoses = diagnoses;
        this.treatments = treatments;
        this.ecog_statuses = ECOG_statuses;
    }
}

class Diagnosis {
  constructor(date, basis) {
    this.date = date;
    this.basis = basis;
  }
}

class Treatment {
  constructor(type, date, surgeryCodes = []) {
    this.type = type;
    this.date = date;
    this.surgeryCodes = surgeryCodes;
  }
}

class ECOGStatus {
  constructor(date, status) {
    this.date = date;
    this.status = status;
  }
}

const patientExample = new Patient(
    1,
  "Namn Namn",
  [
      new Diagnosis("2024-01-15", "PAD")
  ],
  [
    new Treatment("kirurgi", "2024-02-01", ["XY1234", "AB5432"]),
    new Treatment("cytostatikabehandling", "2024-03-10"),
    new Treatment("strålbehandling", "2024-04-05")
  ],
  [
    new ECOGStatus("2024-01-15", 1),
    new ECOGStatus("2024-02-15", 2),
    new ECOGStatus("2024-03-15", 0)
  ]
);

export { Patient, Diagnosis, Treatment, ECOGStatus, patientExample };
