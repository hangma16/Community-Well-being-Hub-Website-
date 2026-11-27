# Community Wellbeing Hub (505IT prototype)

React + Vite + React Router (HashRouter).

## Run it
1. Install Node.js 18+
2. `npm install`, then `npm run dev`, and open the URL shown (usually http://localhost:5173)

Static build: `npm run build`, then `npm run preview` (opening dist/index.html directly is blocked by browsers for module scripts).

## Pages
Home (#/), Services (#/services: card directory, search, category filter, "What to expect" disclosure), Events (#/events: calendar date-picker + list), Book (#/book: 3-step wizard), News (#/news), Contact (#/contact).

## Design system (src/styles.css)
One brand colour, neutral greys, one alert colour. Single typeface (Inter). No emoji or decorative icons. One card pattern: category label, title, body, action.

## HCI / accessibility features
Skip link, landmarks, visible focus ring, aria-expanded on menu and disclosures, aria-pressed on filters and calendar days, labelled fields with inline errors linked by aria-describedby, focus moves to the first error and to each wizard step heading, 44px touch targets, AA contrast, reduced-motion support, no horizontal scroll at 375px.

Run Lighthouse / WAVE / axe and save screenshots for your portfolio. Declare any AI assistance in your AI Use Statement.
