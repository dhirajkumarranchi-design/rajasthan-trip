// Trip data. Edit this file to change places, stops, cities and bookings.
// R = Relaxed, S2 = Scenario 2 (tighter). Coordinates are approximate.

window.TRIP = {
  title: "Rajasthan Trip",
  start: "2026-12-10T09:30:00+05:30",
  plans: {
    R: { name: "Relaxed", short: "R" },
    S2: { name: "Scenario 2", short: "S2" }
  },

  // ---------- Places: the experience content ----------
  places: {
    airport: {
      name: "Jodhpur Airport", ll: [26.2511, 73.0489], kind: "travel",
      hook: "Desert air and a first look at the Sun City.",
      story: "Jodhpur's airport shares its runway with an Indian Air Force base. The city is close to the western border, so the army and air force have a big presence here.",
      feel: ["Look out of the window as you land. The fort sits on its hill to the north.", "Take a prepaid cab to Gulab Sagar."],
      moment: "The first view of Mehrangarh from the cab."
    },
    hotel: {
      name: "Kankariya Heritage", ll: [26.2958, 73.0228], kind: "stay",
      hook: "Your base in the old city, steps from the stepwell.",
      story: "The hotel is in Gulab Sagar, the old-city area around a lake that was made in the 1780s. From the roof you can see the fort.",
      feel: ["Go to the rooftop at sunrise with tea.", "Listen to the temple bells and the morning sounds of the old city."],
      moment: "The fort glowing at night from the rooftop."
    },
    clocktower: {
      name: "Ghanta Ghar (Clock Tower)", wiki: "Ghanta_Ghar_(Jodhpur)", ll: [26.295122, 73.024044], kind: "street",
      hook: "The noisy, happy heart of the old city.",
      story: "Maharaja Sardar Singh built the clock tower in 1909–1910. The clock came from England. For many years it was the only reliable clock for the people in the city.",
      why: "The market around it is named after the same Maharaja. It is still the main meeting point of the old city.",
      feel: ["Drink a thick makhaniya lassi at Shri Mishrilal.", "Eat an egg sandwich at the famous Omelette Shop near the gate.", "Stand under the tower when the lights come on at dusk."],
      moment: "After dark, when the tower is lit and the market is busy.",
      fun: "People still set their watches by this clock."
    },
    sardar: {
      name: "Sardar Market", ll: [26.2958, 73.0247], kind: "street",
      hook: "Spice sacks, tie-dye and bargaining.",
      story: "The market grew around the clock tower in the early 1900s. It has two big gates and narrow lanes for spices, cloth, silver and shoes.",
      feel: ["Smell the dried red chillies and cumin at the spice stalls.", "Look at bandhani (tie-dye) dupattas and leather mojaris.", "Bargain with a smile. Start at about half the first price."],
      moment: "Late morning, when the stalls are open but the crowd is small."
    },
    toorji: {
      name: "Toorji ka Jhalra", wiki: "Toorji_Ka_Jhalra", ll: [26.29713, 73.02305], kind: "heritage",
      hook: "A stepwell of carved sandstone, hidden in the lanes.",
      story: "A royal queen had this stepwell built in the 1740s. Women came down the steps to get water. Later it filled with rubbish for many years. Around 2010 people cleaned and restored it.",
      why: "Stepwells were how desert cities stored water. This one shows how water, design and daily life came together.",
      feel: ["Sit on the steps and look down at the zig-zag pattern.", "Find the carved elephants and small shrines in the walls.", "Watch local boys jump into the water from the steps."],
      moment: "Late afternoon, when the sandstone turns deep orange.",
      fun: "Your hotel is only about 3 minutes' walk from here."
    },
    jaswant: {
      name: "Jaswant Thada", wiki: "Jaswant_Thada", ll: [26.3016, 73.0237], kind: "heritage",
      hook: "White marble that glows in the sun.",
      story: "Maharaja Sardar Singh built this memorial in 1899 for his father, Maharaja Jaswant Singh II. Later rulers of Marwar were also cremated here.",
      why: "People call it the 'Taj Mahal of Marwar'. It is a quiet place between the busy city and the fort.",
      feel: ["Hold your hand behind a marble panel. Some sheets are so thin that light comes through.", "Listen for the ravanhatta, a folk string instrument often played here.", "Look across the small lake to see the fort."],
      moment: "Mid-afternoon sun on the marble.",
      fun: "On a sunny day the marble walls look warm and see-through."
    },
    rockpark: {
      name: "Rao Jodha Desert Rock Park", wiki: "Rao_Jodha_Desert_Rock_Park", ll: [26.304611, 73.016853], kind: "nature",
      hook: "Volcanic rock, desert plants and the fort above you.",
      story: "In 2006 the Mehrangarh Museum Trust began to bring this rocky land back to life. They removed an invasive shrub and planted native desert plants again.",
      why: "It shows what this landscape looked like before the city grew. The pink rock is rhyolite, a very old volcanic rock.",
      feel: ["Walk the short trail over the pink rock.", "Look up at the fort walls rising from the cliffs.", "Look for desert birds in the thorny bushes."],
      moment: "The last hour of light, when the rock and the fort turn red.",
      fun: "The park closes at about 5:30 PM in winter."
    },
    fort: {
      name: "Mehrangarh Fort", wiki: "Mehrangarh", ll: [26.2979, 73.0187], kind: "heritage",
      hook: "A fort that grows out of the rock, high above the blue city.",
      story: "Rao Jodha started the fort in 1459 on a rocky hill called the 'mountain of birds'. He founded Jodhpur at the same time. Rathore kings lived here for about 500 years.",
      why: "It is one of the largest forts in India. The museum inside has palanquins, howdahs, weapons and painted rooms.",
      feel: ["Walk up through the gates. Find the cannonball marks on the walls.", "Look for the small handprints of royal women near Loha Pol.", "See the mirror work in Sheesh Mahal and the gold ceilings in Phool Mahal.", "Look down from the ramparts at the blue houses."],
      moment: "The view from the ramparts near the Chamunda temple.",
      fun: "Scenes of a Batman film were shot here."
    },
    mandore: {
      name: "Mandore Gardens", wiki: "Mandore", ll: [26.3518, 73.0337], kind: "heritage",
      hook: "The old capital, full of red temples and monkeys.",
      story: "Mandore was the capital of Marwar before Jodhpur. Rao Jodha moved the capital to the new fort in 1459 because the hill was safer.",
      why: "The memorials of the rulers here look like temples, not domed chhatris. This style is rare.",
      feel: ["Walk between the tall red sandstone memorials.", "See the Hall of Heroes, with large painted figures cut from rock.", "Watch the langur monkeys. Keep food in your bag."],
      moment: "Early afternoon in the quiet back garden.",
      fun: "Local legend says Mandodari, the wife of Ravana, came from Mandore."
    },
    kaylana: {
      name: "Kaylana Lake", wiki: "Kaylana_Lake", ll: [26.283, 72.967], kind: "nature",
      hook: "A wide, calm lake and a slow desert sunset.",
      story: "Pratap Singh built this lake in 1872. It is an artificial lake, and it still gives drinking water to the city.",
      why: "It is the best place in Jodhpur to see the sun go down over the hills.",
      feel: ["Take a short boat ride if the boats run.", "Drink chai at a stall on the bank.", "Look for winter birds on the water."],
      moment: "The 20 minutes before sunset.",
      fun: "In winter, migratory birds often stop here."
    },
    bluecity: {
      name: "Blue City (Brahmpuri & Navchokiya)", wiki: "Brahmapuri,_Jodhpur", ll: [26.2965, 73.0170], kind: "street",
      hook: "Lanes painted every shade of blue.",
      story: "Many houses below the fort are painted blue. Some people say Brahmin families started it. Others say the blue lime wash keeps the house cool and keeps insects away.",
      why: "These lanes are why Jodhpur is called the Blue City. People still live and work here.",
      feel: ["Walk with no plan. Let the lanes take you.", "Look at the carved doors and small shrines.", "Drink chai at a corner stall and watch the morning start.", "Look up to see the fort above the blue houses."],
      moment: "Early morning or golden hour, when the light is soft.",
      fun: "Ask before you take a photo of people or their homes."
    },
    umaid: {
      name: "Umaid Bhawan Palace", wiki: "Umaid_Bhawan_Palace", ll: [26.2810, 73.0470], kind: "heritage",
      hook: "An Art Deco palace built to fight a famine.",
      story: "Maharaja Umaid Singh built this palace from 1929 to 1943. The work gave jobs to thousands of people during a famine.",
      why: "It is one of the largest private homes in the world. The royal family still lives in one part. One part is a hotel, and one part is a museum.",
      feel: ["See the vintage cars of the royal family.", "Look for the Art Deco clocks and furniture in the museum.", "Look at the palace dome from the lawns."],
      moment: "Late morning, when the sandstone looks golden.",
      fun: "The palace is built from interlocking stone blocks, with no mortar."
    },
    lunch: {
      name: "Gypsy, Sardarpura", ll: [26.2770, 73.0095], kind: "food",
      hook: "A full Rajasthani thali. Pace yourself.",
      story: "Gypsy is a well-known family restaurant for the thali, a plate of many small dishes.",
      feel: ["Try dal baati churma, gatte ki sabzi and ker sangri.", "Say yes to refills, but leave space for dessert."],
      moment: "When the server comes back with more ghee."
    },
    snacks: {
      name: "Janta Sweet Home, Nai Sarak", ll: [26.2925, 73.0270], kind: "food",
      hook: "Mawa kachori: Jodhpur's sweet, flaky treat.",
      story: "Jodhpur is famous for two snacks: the spicy mirchi vada and the sweet mawa kachori.",
      feel: ["Buy mawa kachori for the train.", "Eat one mirchi vada hot, right now."],
      moment: "The first bite of a warm kachori."
    },
    dinner: {
      name: "Rooftop with fort view", ll: [26.2958, 73.0228], kind: "food",
      hook: "Dinner under the lit fort.",
      story: "Many old havelis around the Clock Tower have rooftop restaurants. At night the fort is lit above the city.",
      feel: ["Pick a table that faces the fort.", "Try laal maas if you eat meat, or ker sangri if you do not."],
      moment: "When the fort lights come on."
    },
    station: {
      name: "Jodhpur Junction", ll: [26.2836, 73.0221], kind: "travel",
      hook: "On to the golden city of Jaisalmer.",
      story: "The station building is from the time of the Jodhpur State Railway. The train to Jaisalmer crosses the open Thar desert.",
      feel: ["Get a window seat if you can.", "Watch the land change from scrub to sand dunes."],
      moment: "The first sand dunes from the train window."
    }
  },

  // ---------- Cities and bookings ----------
  cities: [
    {
      id: "jodhpur",
      name: "Jodhpur",
      dates: "10–12 Dec 2026",
      stay: {
        hotel: "Kankariya Heritage",
        address: "Opp. Arya Marudhar Vyayam Sala, Gulab Sagar, Jodhpur 342001",
        mapsUrl: "https://maps.google.com/?q=Kankariya+Heritage+Gulab+Sagar+Jodhpur",
        checkIn: "Thu 10 Dec, 1:30 PM (ask for early check-in)",
        checkOut: "Sat 12 Dec, by 9:45 AM (confirm with hotel)",
        phone: "",
        bookingRef: "",
        notes: "Clock Tower and Sardar Market: 5 min walk. Toorji stepwell: 3 min walk. Fort: about 15 min walk or a short auto ride."
      },
      arrival: { mode: "Flight", when: "Thu 10 Dec, 9:30 AM", where: "Jodhpur Airport (JDH), about 20 min to hotel", ref: "" },
      departure: { mode: "Train", when: "Sat 12 Dec, 2:50 PM", where: "Jodhpur Junction → Jaisalmer. Reach station by 2:15 PM.", ref: "" },
      tips: [
        "Nights in December are cold. Carry a jacket for rooftop dinners.",
        "Jaswant Thada and Umaid Bhawan Museum close at about 5 PM.",
        "On Sat, book one cab from checkout to the station. Keep bags in it."
      ]
    },
    { id: "jaisalmer", name: "Jaisalmer", dates: "From 12 Dec", pending: true },
    { id: "jaipur", name: "Jaipur", dates: "Later", pending: true }
  ],

  // ---------- Days and stops ----------
  days: [
    {
      id: "d1", city: "jodhpur", label: "Thu 10 Dec", date: "2026-12-10",
      mood: "Checked in early. Rest first, then let the old city find you.",
      stops: [
        { id: "land", place: "airport", name: "Landed, cab to hotel", times: { R: "09:30", S2: "09:30" } },
        { id: "bags", place: "hotel", name: "Checked in early", note: "Done. The room was ready.", times: { R: "10:15", S2: "10:15" } },
        { id: "rest1", place: "hotel", name: "Freshen up and rest", note: "Short nap after the early flight.", times: { R: "11:15", S2: "11:15" }, rest: true },
        { id: "bfast1", place: "clocktower", name: "Brunch at the Clock Tower", note: "Makhaniya lassi at Shri Mishrilal. 5 min walk.", times: { R: "12:30", S2: "12:30" } },
        { id: "sardar", place: "sardar", name: "Sardar Market walk", times: { R: "13:15", S2: "13:15" } },
        { id: "toorji-am", place: "toorji", name: "Toorji ka Jhalra stepwell", note: "3 min from hotel.", times: { S2: "14:00" } },
        { id: "rest1b", place: "hotel", name: "Rest at hotel", note: "Skip the afternoon sun.", times: { R: "14:00", S2: "14:30" }, rest: true },
        { id: "jaswant1", place: "jaswant", name: "Jaswant Thada", times: { S2: "15:45" }, closes: "17:00" },
        { id: "rockpark", place: "rockpark", name: "Rao Jodha Desert Rock Park", times: { S2: "16:45" }, closes: "17:30" },
        { id: "toorji-pm", place: "toorji", name: "Toorji stepwell at sunset", times: { R: "16:45" } },
        { id: "clocknight", place: "clocktower", name: "Clock Tower at night", note: "Try the Omelette Shop.", times: { R: "18:30", S2: "19:00" } },
        { id: "dinner1", place: "dinner", name: "Rooftop dinner at hotel", times: { R: "20:00", S2: "20:00" } }
      ]
    },
    {
      id: "d2", city: "jodhpur", label: "Fri 11 Dec", date: "2026-12-11",
      mood: "The fort day. Climb high, then slow down.",
      stops: [
        { id: "bfast2", place: "hotel", name: "Breakfast at hotel", times: { R: "08:30", S2: "08:00" } },
        { id: "fort", place: "fort", name: "Mehrangarh Fort", note: "Take the audio guide.", times: { R: "09:15", S2: "09:00" }, closes: "17:00" },
        { id: "fortlunch", place: "fort", name: "Lunch inside the fort", note: "Fort café with a view.", times: { R: "12:30", S2: "12:15" } },
        { id: "jaswant2", place: "jaswant", name: "Jaswant Thada", times: { R: "13:45" }, closes: "17:00" },
        { id: "mandore", place: "mandore", name: "Mandore Gardens", note: "Cab, about 25 min.", times: { S2: "13:30" } },
        { id: "rest2", place: "hotel", name: "Rest at hotel", note: "Skip the afternoon sun.", times: { R: "15:00", S2: "15:00" }, rest: true },
        { id: "kaylana", place: "kaylana", name: "Kaylana Lake sunset", note: "Cab, about 20 min.", times: { S2: "16:45" } },
        { id: "blue-pm", place: "bluecity", name: "Blue City lanes walk", times: { R: "17:30" } },
        { id: "dinner2", place: "dinner", name: "Dinner with fort view", times: { R: "19:30", S2: "19:30" } }
      ]
    },
    {
      id: "d3", city: "jodhpur", label: "Sat 12 Dec", date: "2026-12-12",
      mood: "One last palace, one big thali, then the desert train.",
      stops: [
        { id: "blue-am", place: "bluecity", name: "Blue City morning walk", note: "Optional.", times: { S2: "07:30" } },
        { id: "pack", place: "hotel", name: "Breakfast and pack", note: "Check out by 9:45 AM.", times: { R: "08:30", S2: "08:45" } },
        { id: "umaid", place: "umaid", name: "Umaid Bhawan Palace Museum", note: "Keep bags in a booked cab.", times: { R: "10:00", S2: "10:00" }, closes: "17:00" },
        { id: "gypsy", place: "lunch", name: "Thali lunch at Gypsy", times: { R: "12:00", S2: "12:00" } },
        { id: "snacks", place: "snacks", name: "Snacks for the train", times: { R: "13:30", S2: "13:30" } },
        { id: "station", place: "station", name: "Train to Jaisalmer, 2:50 PM", note: "Reach the station by 2:15 PM.", times: { R: "14:15", S2: "14:15" }, fixed: true }
      ]
    }
  ]
};
