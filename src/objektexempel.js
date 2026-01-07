export const patientExample = {
  id: 2,
  name: "Namn Efternamn",
  diagnoses: [
      { date: "2025-05-20", basis: "röntgen" },
      { date: "2025-05-20", basis: "PAD" }
  ],
  treatments: [
      { type: "kirurgi", date: "2025-06-15", surgeryCodes: ["AB1234", "XY1000"] },
      { type: "cytostatikabehandling", date: "2026-06-15"}

  ],
  ecogStatuses: [
      { date: "2026-05-20", status: 0 },
      { date: "2026-05-27", status: 1 },
      { date: "2026-05-29", status: 1 }
  ]
};
