# Fråga 1
![Databasdesign.png](Databasdesign.png)

Grund för diagnos och behandlingstyp skulle rimligen kunna bytas ut mot kodade heltal istället för att sparas som text.

# Fråga 2
```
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
```

# Fråga 3-5
## Körning
Beroenden installeras med `npm install` och servern startas sedan genom `npm run dev`