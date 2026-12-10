# Roadmap

## Done (build 2, 10 Dec 2026)

- Move stops up and down in the timeline: drag by the handle, or use the arrows. The moved stop gets a start time that fits between its new neighbours.
- Edit the start time of any stop.
- Edit how long you stay at each stop. The timeline shows "start to end", and warns when a stop runs into the next one.
- Add your own stop anywhere: "Add a stop after this" under each stop, with name, time, how long and a note.
- Add your own items to the "Experience it" checklist on each place card. Items are shared with the group; ticks stay on each phone.

## Next build: "Trip Details"

Rename the app from "Rajasthan Trip" to **Trip Details**, so it works for any trip.

### 1. Trip Planner section

Ask the user:

- **Places:** one or more cities or regions to visit.
- **Who is travelling:**
  - Adults: male, female
  - Senior citizens
  - Children under 2 years
  - Children under 7 years
- **Pace:** the user picks two of these, to mix:
  1. Relax
  2. Tight
  3. I want to experience everything
  4. Somewhere in between

### 2. Bookings in

- Let the user drop tickets, hotel bookings, cab bookings and other files (PDF, image, email text).
- Or connect Gmail or another inbox to find them automatically.
- Read the details: dates, times, PNR, hotel name, address, check-in and check-out.

### 3. Plan with Claude

- Send the trip details, the travellers and the pace to the Claude API.
- Claude makes the day-by-day plan in the same format as `data.js`: places with history, why it matters, what to experience, what to eat and buy, best time, ticket, hours, time needed, and two scenarios.
- Publish the plan to the shared live plan, so everyone in the group sees it.

### Open questions for the next build

- Where the Claude API key lives (it must not be in the public page; use a small server such as Apps Script or a serverless function).
- How to read bookings: upload and parse in the browser, or a Gmail connection with read-only scope.
- How to handle the needs of senior citizens and small children in the plan (rest time, walking distance, stairs, food).
