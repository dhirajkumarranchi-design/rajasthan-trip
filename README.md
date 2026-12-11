# Rajasthan Trip

A phone web app for our trip: Jodhpur, then Jaisalmer and Jaipur.
It is made for the experience of each place, not only for times and addresses.

## What it does

| Tab | What you get |
|---|---|
| **Journey** | A countdown before the trip. During the trip it shows **Now** and **Next**. Each day has a mood line and a timeline of places. Tap a place to open its card: photo, what to experience (with tick boxes), the best moment, the story, why it matters, a small map and **Directions**. |
| **Map** | The day's route on a map, with numbered pins in visit order. Tap a pin to open the place. |
| **Stay** | Hotel, check-in, check-out, arrival and departure for each city. Anyone with the PIN can edit them for everyone. |
| **Photos** | Upload photos and videos to one Google Drive folder. When a file shows **Saved**, delete it from your phone. |

**One shared plan.** Everyone sees the same live plan. Tap **Change the plan**, mix stops from Relaxed and Scenario 2, then tap **Publish to everyone**. The other phones get the change within 30 seconds, or when they open the app. To publish, you need the trip PIN, so only your group can change it.

Tick boxes on place cards are personal. Each phone keeps its own ticks.

## Files

| File | What it does |
|---|---|
| `index.html` | Page shell |
| `styles.css` | Look and layout |
| `data.js` | All trip content: places, stories, experiences, coordinates, days, stops, bookings |
| `config.js` | Sync link, Google Client ID, Drive folder name |
| `sync.js` | Reads and saves the shared plan |
| `drive.js` | Google sign-in and Drive upload |
| `app.js` | Screens and logic |
| `apps-script/Code.gs` | The small server for the shared plan (runs free in your Google account) |

Photos of places come from Wikipedia while the app runs. Maps use OpenStreetMap.

## Step 1. Put it on GitHub Pages

1. Make a new GitHub repository named `rajasthan-trip`.
2. Upload all files in this folder.
3. Go to **Settings → Pages**. Under **Source**, select **Deploy from a branch**, then `main` and `/ (root)`. Click **Save**.
4. After 1–2 minutes, the app is at `https://YOUR-USERNAME.github.io/rajasthan-trip/`.
5. On each phone, open the link and select **Add to Home screen**.

Journey, Map and Stay work now. The plan saves on each phone until you do Step 2.

## Step 2. Turn on the shared live plan (about 5 minutes)

1. Go to <https://script.google.com>. Click **New project**. Name it `Rajasthan Trip sync`.
2. Delete the sample code. Paste all of `apps-script/Code.gs`.
3. In the `setPin` function, change `"1234"` to your own trip PIN.
4. In the toolbar, select the function `setPin` and click **Run**. Allow the permissions.
5. Click **Deploy → New deployment**. Select type **Web app**.
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Click **Deploy**. Copy the **Web app URL** (it ends with `/exec`).
7. Open `config.js`. Paste the URL into `SYNC_URL`. Commit.
8. Give the trip PIN to your group. The app asks for your name and the PIN the first time you publish.

If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version**, so the URL stays the same.

## Step 3. Turn on photo and video upload (about 10 minutes)

1. Go to <https://console.cloud.google.com/>. Create a project named `Trip planner`.
2. **APIs & Services → Library**: enable **Google Drive API**.
3. **OAuth consent screen** (or **Google Auth Platform**): user type **External**. App name `Rajasthan Trip`. Add each person who will upload as a **test user**.
4. **Credentials → Create credentials → OAuth client ID**. Type **Web application**. Under **Authorized JavaScript origins**, add `https://YOUR-USERNAME.github.io`. Copy the **Client ID**.
5. Paste it into `GOOGLE_CLIENT_ID` in `config.js`. Commit.
6. In the app, open **Photos** and tap **Sign in with Google**. Google says the app is not verified. This is normal for a personal app. Tap **Continue**.

The app asks only for `drive.file`. With it, the app can see only the folder and files it makes, not the rest of your Drive. The Client ID is safe to publish. Do not make a client secret.

To let everyone upload into the same folder: after your first upload, open the Drive folder and share it with the group as **Editor**. Each person's uploads go to the folder that their own sign-in created. So the simplest way is that one person uploads for the group each evening, or each person shares their folder with the others.

## Daily routine to free phone space

1. At the hotel, connect to Wi-Fi.
2. Open **Photos**. Tap **Choose photos and videos**. Select the day's files.
3. Keep the screen open until each file shows **Saved**.
4. Delete those files from the phone gallery. Then empty **Recently deleted**.

## Add Jaisalmer and Jaipur

In `data.js`:

1. Add the new places to `places`. Each place has a `name`, coordinates in `ll`, a `kind`, a `hook`, a `story`, a list in `feel`, and a `moment`. Add `wiki` (the Wikipedia page name) to get a photo.
2. Fill in the city in `cities`.
3. Add new `days` with their `stops`. Give each stop a time for `R`, for `S2`, or for both.

Commit. Every phone gets the new days. Stops that you already published stay as they are.

## Run on your computer

Run `python3 -m http.server 8000` in this folder. Open `http://localhost:8000`.

## App PIN and private details

- The app opens with a 4-digit PIN. The first person to open it after this update sets the PIN.
- Tickets, seats, booking numbers and boarding pass links go in **Private details** in the City tab. They are encrypted on the phone with the PIN (AES-GCM, PBKDF2-SHA-256, 600,000 rounds). Only the encrypted text is saved in the shared plan.
- The PIN is never saved in this repo or on the server. Nobody can get it back. "Forgot the PIN?" deletes the private details so you can set a new PIN.
- The day plan, places, hotel names and train times are in this public repo, so the PIN only hides them on screen. Only the private details are truly protected.
- A 4-digit PIN slows people down but a determined person with a strong computer could guess it. Do not store anything that would cause real harm if it leaked.
