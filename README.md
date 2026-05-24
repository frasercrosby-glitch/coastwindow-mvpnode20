# CoastWindow MVP pilot

CoastWindow is a family beach-planning prototype. It combines family preferences, journey timing, tide/sand windows, facility distances, local knowledge and data confidence into one practical recommendation.

## What has been completed

1. The single-file prototype has been refactored into a modular React/Vite project.
2. The visible data-confidence layer is retained and now sits in separate UI/data structures.
3. A pilot beach-data template has been created in `testing/pilot_beach_data_template.csv`.

## Project structure

```text
src/
  App.jsx
  components/
    BeachCard.jsx
    Controls.jsx
    DataConfidencePanel.jsx
    FacilityMap.jsx
    JourneyPlanner.jsx
    LocalKnowledgePanel.jsx
    TideCurve.jsx
    UI.jsx
  data/
    beaches.js
    facilities.js
    localKnowledge.js
  utils/
    confidence.js
    journey.js
    scoring.js

testing/
  pilot_beach_data_template.csv
  tester_feedback_questions.md
  tester_invite_message.md
```

## Run locally

```bash
npm install
npm run dev
```

## Build for deployment

```bash
npm run build
```

The production output will be created in the `dist` folder.

## Recommended pilot workflow

1. Replace sample beach data with researched records for five beaches.
2. Keep every item tagged with `source`, `lastChecked` and `confidence`.
3. Deploy the prototype as a private or unlisted web link.
4. Send the link to 5-10 testers using the message in `testing/tester_invite_message.md`.
5. Capture feedback using the questions in `testing/tester_feedback_questions.md`.

## Data confidence categories

- `official`: direct official source.
- `verified`: manually checked against a reliable source.
- `estimated`: plausible but not live or fully verified.
- `community`: local/user-submitted note.
- `review`: newly submitted and pending review.
- `unknown`: not yet established.

## Safety wording

The app should avoid saying “safe to swim”. Use terms such as “more favourable”, “check local signs”, “check lifeguard flags” and “not a substitute for local safety advice”.
