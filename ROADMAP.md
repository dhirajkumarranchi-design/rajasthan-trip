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

### 4. Suggestions that fit the group

For each place, Claude tags and suggests experiences by who will enjoy them:

| Group | What they want | What the plan does |
|---|---|---|
| Children under 2 | Short outings, nap times, shade, clean toilets, pram access | Fewer stops, a long midday break, flags steps and steep ramps |
| Children under 7 | Animals, open space, hands-on things, simple food | Adds parks, boat rides, puppet shows, camel or horse rides; short museum time |
| Adults | Culture, food, shopping, photos, adventure | Full sights, food walks, markets, zipline, sunset spots |
| Senior citizens | Comfort, history, temples, less walking | Lifts and golf carts where they exist, seated viewpoints, early starts, rest after lunch |

Each place card shows small labels such as "Good for kids", "Easy for seniors", "Many steps", "Pram friendly", "Has a lift".
The user can also say what they want to experience: history, food, shopping, nature, spiritual, photography, adventure, nightlife, slow time.

### 5. Claude API, with a PIN (security design)

The Claude API key must never be in the GitHub page. A key in a public page can be copied by anyone, even if the page asks for a PIN, and a 4-digit PIN that protects a key in the browser can be guessed in less than a second.

So the key and the PIN both stay on the server:

1. The **Apps Script** that already runs the shared plan also gets two Script Properties: `CLAUDE_API_KEY` and `AI_PIN`. They are set in Apps Script, not in the repo.
2. The app sends the trip details and the PIN typed by the user to Apps Script.
3. Apps Script checks the PIN. After 5 wrong PINs, it stops for 15 minutes.
4. If the PIN is right, Apps Script calls the Claude API with the key and sends back only the plan.
5. Optional: a daily limit on calls, so a leaked PIN cannot run up a bill.

The PIN is never written in this repo.

### Open questions for the next build

- How to read bookings: upload and parse in the browser, or a Gmail connection with read-only scope.
- Which Claude model to use, and a monthly spend limit in the Anthropic console.
