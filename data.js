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
      name: "Jodhpur Airport", photos: "Jodhpur Airport", ll: [26.2511, 73.0489], kind: "travel",
      hook: "Desert air and a first look at the Sun City.",
      story: "Jodhpur's airport shares its runway with an Indian Air Force base. The city is close to the western border, so the army and air force have a big presence here.",
      feel: ["Look out of the window as you land. The fort sits on its hill to the north.", "Take a prepaid cab to Gulab Sagar."],
      moment: "The first view of Mehrangarh from the cab."
    },
    hotel: {
      name: "Kankariya Heritage", photos: "Gulab Sagar Jodhpur", ll: [26.2958, 73.0228], kind: "stay",
      hook: "Your base in the old city, steps from the stepwell.",
      story: "The hotel is in Gulab Sagar, the old-city area around a lake that was made in the 1780s. From the roof you can see the fort.",
      feel: ["Go to the rooftop at sunrise with tea.", "Listen to the temple bells and the morning sounds of the old city."],
      moment: "The fort glowing at night from the rooftop."
    },
    clocktower: {
      name: "Ghanta Ghar (Clock Tower)", photos: "Ghanta Ghar Jodhpur clock tower", visit: { best: "Evening, when the tower is lit", ticket: "Free", hours: "Market from late morning till late evening", duration: "45 min – 1 h" }, wiki: "Ghanta_Ghar_(Jodhpur)", ll: [26.295122, 73.024044], kind: "street",
      hook: "The noisy, happy heart of the old city.",
      story: "Maharaja Sardar Singh built the clock tower in 1909–1910. The clock came from England. For many years it was the only reliable clock for the people in the city.",
      why: "The market around it is named after the same Maharaja. It is still the main meeting point of the old city.",
      feel: ["Drink a thick makhaniya lassi at Shri Mishrilal.", "Eat an egg sandwich at the famous Omelette Shop near the gate.", "Stand under the tower when the lights come on at dusk."],
      moment: "After dark, when the tower is lit and the market is busy.",
      fun: "People still set their watches by this clock.",
      eat:[["Makhaniya lassi","Shri Mishrilal Hotel, at the Clock Tower gate","Thick, saffron and butter on top. One glass is enough for two."],["Egg sandwich or masala omelette","Omelette Shop, at the Sardar Market gate","A small stall that is famous across India."]],
      buy:[["Lac bangles","Stalls around the Clock Tower","Light and colourful. Cheap gifts for many people."],["Silver jewellery","Lanes around Sardar Market","Check the 925 stamp. Bargain."]]
    },
    sardar: {
      name: "Sardar Market", photos: "Sardar Market Jodhpur", visit: { best: "Late morning or early evening", ticket: "Free", hours: "Shops open from late morning till evening", duration: "1–1.5 h" }, ll: [26.2958, 73.0247], kind: "street",
      hook: "Spice sacks, tie-dye and bargaining.",
      story: "The market grew around the clock tower in the early 1900s. It has two big gates and narrow lanes for spices, cloth, silver and shoes.",
      feel: ["Smell the dried red chillies and cumin at the spice stalls.", "Look at bandhani (tie-dye) dupattas and leather mojaris.", "Bargain with a smile. Start at about half the first price."],
      moment: "Late morning, when the stalls are open but the crowd is small.",
      eat:[["Kachori and chai","Stalls inside the market","Eat where you see locals."]],
      buy:[["Spices and masala tea","MV Spices (Mohanlal Verhomal), Sardar Market","A famous family spice shop. They seal packets for travel."],["Bandhani and leheriya cloth","Textile shops in Sardar Market and Tripolia Bazaar","Dupattas and sarees in tie-dye. Real bandhani has tiny raised dots."],["Leather mojaris","Shoe shops in the market","Try them on. New mojaris are stiff for a few days."]]
    },
    toorji: {
      name: "Toorji ka Jhalra", photos: "Toorji ka Jhalra stepwell Jodhpur", visit: { best: "Late afternoon, for orange light", ticket: "Free", hours: "Open all day", duration: "30–45 min" }, wiki: "Toorji_Ka_Jhalra", ll: [26.29713, 73.02305], kind: "heritage",
      hook: "A stepwell of carved sandstone, hidden in the lanes.",
      story: "A royal queen had this stepwell built in the 1740s. Women came down the steps to get water. Later it filled with rubbish for many years. Around 2010 people cleaned and restored it.",
      why: "Stepwells were how desert cities stored water. This one shows how water, design and daily life came together.",
      feel: ["Sit on the steps and look down at the zig-zag pattern.", "Find the carved elephants and small shrines in the walls.", "Watch local boys jump into the water from the steps."],
      moment: "Late afternoon, when the sandstone turns deep orange.",
      fun: "Your hotel is only about 3 minutes' walk from here.",
      eat:[["Coffee, juice, light meals","Stepwell Café, next to the stepwell","Sit on the terrace and look down at the steps."]],
      buy:[["Design gifts, block prints, home décor","Small boutiques around the stepwell square","Better quality than the market, fixed prices."]]
    },
    jaswant: {
      name: "Jaswant Thada", photos: "Jaswant Thada Jodhpur", visit: { best: "Afternoon, for glowing marble", ticket: "₹30 (Indian adult). Camera fee extra.", hours: "9 AM – 5 PM", duration: "30–45 min" }, wiki: "Jaswant_Thada", ll: [26.3016, 73.0237], kind: "heritage",
      hook: "White marble that glows in the sun.",
      story: "Maharaja Sardar Singh built this memorial in 1899 for his father, Maharaja Jaswant Singh II. Later rulers of Marwar were also cremated here.",
      why: "People call it the 'Taj Mahal of Marwar'. It is a quiet place between the busy city and the fort.",
      feel: ["Hold your hand behind a marble panel. Some sheets are so thin that light comes through.", "Listen for the ravanhatta, a folk string instrument often played here.", "Look across the small lake to see the fort."],
      moment: "Mid-afternoon sun on the marble.",
      fun: "On a sunny day the marble walls look warm and see-through.",
      eat:[["Water and a snack only","Small stalls near the gate","There is no real café. Eat at the fort before or after."]],
      buy:[["Ravanhatta music CD or a small instrument","From the folk musicians at the memorial","Ask first. A small tip for the music is kind."]]
    },
    rockpark: {
      name: "Rao Jodha Desert Rock Park", photos: "Rao Jodha Desert Rock Park", visit: { best: "Late afternoon or early morning", ticket: "₹100. Guided walk extra.", hours: "Winter: 8 AM – 5:30 PM", duration: "1–1.5 h" }, wiki: "Rao_Jodha_Desert_Rock_Park", ll: [26.304611, 73.016853], kind: "nature",
      hook: "Volcanic rock, desert plants and the fort above you.",
      story: "In 2006 the Mehrangarh Museum Trust began to bring this rocky land back to life. They removed an invasive shrub and planted native desert plants again.",
      why: "It shows what this landscape looked like before the city grew. The pink rock is rhyolite, a very old volcanic rock.",
      feel: ["Walk the short trail over the pink rock.", "Look up at the fort walls rising from the cliffs.", "Look for desert birds in the thorny bushes."],
      moment: "The last hour of light, when the rock and the fort turn red.",
      fun: "The park closes at about 5:30 PM in winter.",
      eat:[["Carry water","No café inside the park","The fort café is close by."]],
      buy:[["Field guides and postcards","The park visitor centre","Books on desert plants and birds."]]
    },
    fort: {
      name: "Mehrangarh Fort", photos: "Mehrangarh Fort", visit: { best: "9 AM, at opening, before crowds", ticket: "₹100 (Indian adult). Some 2026 listings say ₹200. Audio guide extra.", hours: "9 AM – 5 PM, all days", duration: "2.5–3 h with the museum" }, wiki: "Mehrangarh", ll: [26.2979, 73.0187], kind: "heritage",
      hook: "A fort that grows out of the rock, high above the blue city.",
      story: "Rao Jodha started the fort in 1459 on a rocky hill called the 'mountain of birds'. He founded Jodhpur at the same time. Rathore kings lived here for about 500 years.",
      why: "It is one of the largest forts in India. The museum inside has palanquins, howdahs, weapons and painted rooms.",
      feel: ["Walk up through the gates. Find the cannonball marks on the walls.", "Look for the small handprints of royal women near Loha Pol.", "See the mirror work in Sheesh Mahal and the gold ceilings in Phool Mahal.", "Look down from the ramparts at the blue houses."],
      moment: "The view from the ramparts near the Chamunda temple.",
      fun: "Scenes of a Batman film were shot here.",
      eat:[["Light lunch, chai, snacks","Café Mehran, inside the fort","Easy and quick, with seating in the courtyard."],["Rajasthani dinner with a view","Chokelao Mahal terrace, inside the fort (evenings)","Book ahead. Very special at night."]],
      buy:[["Miniature painting prints, textiles, books","Mehrangarh Museum shop, inside the fort","Good quality and fixed prices. Best souvenir shop in the city."],["Puppets and small crafts","Stalls along the path down from the fort","Bargain gently."]]
    },
    mandore: {
      name: "Mandore Gardens", photos: "Mandore Garden Jodhpur", visit: { best: "Early afternoon on a weekday", ticket: "Garden free. Museum ₹50.", hours: "Garden 8 AM – 8 PM. Museum 9 AM – 6 PM, closed Fridays.", duration: "1–1.5 h" }, wiki: "Mandore", ll: [26.3518, 73.0337], kind: "heritage",
      hook: "The old capital, full of red temples and monkeys.",
      story: "Mandore was the capital of Marwar before Jodhpur. Rao Jodha moved the capital to the new fort in 1459 because the hill was safer.",
      why: "The memorials of the rulers here look like temples, not domed chhatris. This style is rare.",
      feel: ["Walk between the tall red sandstone memorials.", "See the Hall of Heroes, with large painted figures cut from rock.", "Watch the langur monkeys. Keep food in your bag."],
      moment: "Early afternoon in the quiet back garden.",
      fun: "Local legend says Mandodari, the wife of Ravana, came from Mandore.",
      eat:[["Chai, roasted corn, namkeen","Stalls at the garden gate","Keep food in your bag. The monkeys watch."]],
      buy:[["Little to buy here","—","Save your shopping for the old city."]]
    },
    kaylana: {
      name: "Kaylana Lake", photos: "Kaylana Lake Jodhpur", visit: { best: "The hour before sunset", ticket: "Free. Boating extra.", hours: "Open daylight hours. Boats about 9 AM – 6 PM.", duration: "1 h" }, wiki: "Kaylana_Lake", ll: [26.283, 72.967], kind: "nature",
      hook: "A wide, calm lake and a slow desert sunset.",
      story: "Pratap Singh built this lake in 1872. It is an artificial lake, and it still gives drinking water to the city.",
      why: "It is the best place in Jodhpur to see the sun go down over the hills.",
      feel: ["Take a short boat ride if the boats run.", "Drink chai at a stall on the bank.", "Look for winter birds on the water."],
      moment: "The 20 minutes before sunset.",
      fun: "In winter, migratory birds often stop here.",
      eat:[["Chai and pakoras","Stalls on the lake bank","Best with the sunset."]],
      buy:[["Nothing to buy here","—","Just the view."]]
    },
    bluecity: {
      name: "Blue City (Brahmpuri & Navchokiya)", photos: "Blue City Jodhpur houses", visit: { best: "Early morning or golden hour", ticket: "Free", hours: "Any time in daylight", duration: "1–1.5 h" }, wiki: "Brahmapuri,_Jodhpur", ll: [26.2965, 73.0170], kind: "street",
      hook: "Lanes painted every shade of blue.",
      story: "Many houses below the fort are painted blue. Some people say Brahmin families started it. Others say the blue lime wash keeps the house cool and keeps insects away.",
      why: "These lanes are why Jodhpur is called the Blue City. People still live and work here.",
      feel: ["Walk with no plan. Let the lanes take you.", "Look at the carved doors and small shrines.", "Drink chai at a corner stall and watch the morning start.", "Look up to see the fort above the blue houses."],
      moment: "Early morning or golden hour, when the light is soft.",
      fun: "Ask before you take a photo of people or their homes.",
      eat:[["Chai and a fresh kachori","Corner stalls in Navchokiya","Morning is the best time."],["Rooftop café with a fort view","Small cafés on haveli roofs in Navchokiya","Good for a long break."]],
      buy:[["Hand-painted postcards and small art","Artists and small shops in the lanes","Buy from the person who made it."]]
    },
    umaid: {
      name: "Umaid Bhawan Palace", photos: "Umaid Bhawan Palace", visit: { best: "Morning, at opening", ticket: "Museum ₹30 (Indian adult)", hours: "9 AM – 5 PM", duration: "45 min – 1.5 h" }, wiki: "Umaid_Bhawan_Palace", ll: [26.2810, 73.0470], kind: "heritage",
      hook: "An Art Deco palace built to fight a famine.",
      story: "Maharaja Umaid Singh built this palace from 1929 to 1943. The work gave jobs to thousands of people during a famine.",
      why: "It is one of the largest private homes in the world. The royal family still lives in one part. One part is a hotel, and one part is a museum.",
      feel: ["See the vintage cars of the royal family.", "Look for the Art Deco clocks and furniture in the museum.", "Look at the palace dome from the lawns."],
      moment: "Late morning, when the sandstone looks golden.",
      fun: "The palace is built from interlocking stone blocks, with no mortar.",
      eat:[["Fine dining (palace hotel)","Pillars, at the Taj palace hotel","Expensive. Book ahead. Not part of the museum ticket."]],
      buy:[["Books and postcards","The museum shop","Small, but good for a royal-history book."],["Antique-style furniture and décor","Shops on the roads near the palace","Jodhpur is known for this. They can ship."]]
    },
    lunch: {
      name: "Gypsy, Sardarpura", photos: "Rajasthani thali", ll: [26.2770, 73.0095], kind: "food",
      hook: "A full Rajasthani thali. Pace yourself.",
      story: "Gypsy is a well-known family restaurant for the thali, a plate of many small dishes.",
      feel: ["Try dal baati churma, gatte ki sabzi and ker sangri.", "Say yes to refills, but leave space for dessert."],
      moment: "When the server comes back with more ghee.",
      eat:[["Full Rajasthani thali","Gypsy, Sardarpura","Dal baati churma, gatte, ker sangri, and refills."]],
      buy:[["Jodhpuri bandhgala coat (made to measure)","Tailors in Sardarpura","Needs 2–3 days. Only if you have time."]]
    },
    snacks: {
      name: "Janta Sweet Home, Nai Sarak", photos: "Pyaaz kachori", ll: [26.2925, 73.0270], kind: "food",
      hook: "Mawa kachori: Jodhpur's sweet, flaky treat.",
      story: "Jodhpur is famous for two snacks: the spicy mirchi vada and the sweet mawa kachori.",
      feel: ["Buy mawa kachori for the train.", "Eat one mirchi vada hot, right now."],
      moment: "The first bite of a warm kachori.",
      eat:[["Mawa kachori and pyaaz kachori","Janta Sweet Home, Nai Sarak","Pyaaz kachori is spicy. Mawa kachori is sweet."],["Mawa kachori","Rawat Mishthan Bhandar, near the station","Very famous. Good stop before the train."],["Mirchi vada","Janta Sweet Home, Nai Sarak","A big chilli in gram flour batter. Eat it hot."]],
      buy:[["Packed namkeen and sweets","Janta Sweet Home or Rawat","Ask for travel packing."]]
    },
    dinner: {
      name: "Rooftop with fort view", photos: "Mehrangarh fort night Jodhpur", ll: [26.2958, 73.0228], kind: "food",
      hook: "Dinner under the lit fort.",
      story: "Many old havelis around the Clock Tower have rooftop restaurants. At night the fort is lit above the city.",
      feel: ["Pick a table that faces the fort.", "Try laal maas if you eat meat, or ker sangri if you do not."],
      moment: "When the fort lights come on.",
      eat:[["Laal maas (spicy mutton) or ker sangri","Indique, rooftop of Pal Haveli","Fort view. Book a table near the edge."],["Dinner at your hotel roof","Kankariya Heritage rooftop","No walking needed after a long day."]],
      buy:[]
    },
    station: {
      name: "Jodhpur Junction", photos: "Jodhpur Junction railway station", ll: [26.2836, 73.0221], kind: "travel",
      hook: "On to the golden city of Jaisalmer.",
      story: "The station building is from the time of the Jodhpur State Railway. The train to Jaisalmer crosses the open Thar desert.",
      feel: ["Get a window seat if you can.", "Watch the land change from scrub to sand dunes."],
      moment: "The first sand dunes from the train window."
    },

    // ---------- Jaisalmer ----------
    jsmstay: {
      name: "Mandir Palace (WelcomHeritage)", photos: "Mandir Palace Jaisalmer Badal Vilas", ll: [26.9183, 70.9122], kind: "stay",
      hook: "You sleep in a royal palace below the golden fort.",
      story: "Maharawal Moolraj built Mandir Palace about two hundred years ago, around the temples of Shri Ram and Shri Girdhariji. The rulers of Jaisalmer lived here for more than two centuries. Later rulers added new wings; Jawahir Vilas is the newest, from the early 1900s.",
      why: "Its tower, Badal Vilas (the 'palace in the clouds'), is the tallest building below the fort. Muslim craftsmen carved it in the shape of a tazia, so it is also called the Tazia Tower.",
      feel: ["Look up at the five carved balconies of Badal Vilas.", "Go to the roof at sunrise and watch the fort turn gold.", "Have the welcome drink and ask the staff about the palace's history."],
      moment: "The fort glowing gold from the palace roof at sunrise.",
      fun: "Part of the palace is still a royal home and part is a museum.",
      eat: [["Breakfast", "In the hotel. It is part of your booking.", "Eat on the terrace if it is open."]],
      buy: [["Postcards and books on Jaisalmer", "Hotel shop or the palace museum shop", "Ask at the front desk."]]
    },
    jsmfood: {
      name: "Rooftop café with a fort view", photos: "Jaisalmer Fort rooftop", ll: [26.9124, 70.9126], kind: "food",
      hook: "Slow food under the golden walls.",
      story: "Many old houses in and around the fort have rooftop cafés. From the roofs you see the fort walls and the town below.",
      feel: ["Pick a table that faces the fort walls.", "Try ker sangri, a dish of desert beans and berries, or dal baati churma."],
      moment: "When the walls turn gold in the late light."
    },
    jsmfort: {
      name: "Jaisalmer Fort (Sonar Qila)", photos: "Jaisalmer Fort", wiki: "Jaisalmer_Fort", ll: [26.9124, 70.9126], kind: "heritage",
      visit: { best: "Morning, before the sun gets strong", ticket: "Free to walk in. The Fort Palace Museum has a ticket.", hours: "9 AM – 5 PM (travel listings)", duration: "1.5–2 h" },
      hook: "A golden fort where people still live, shop and pray.",
      story: "Rawal Jaisal, a Bhati Rajput ruler, founded the fort in 1156 on Trikuta Hill. It stood on the camel caravan routes between India, Persia and Central Asia, and the trade made the city rich.",
      why: "It is one of the very few 'living forts' in the world: families still live inside its walls. It is part of the Hill Forts of Rajasthan, a UNESCO World Heritage Site.",
      feel: ["Walk up through the four big gates, Akhai Pol to Hawa Pol.", "Get lost in the narrow lanes. Look at the carved balconies over your head.", "Stand on the ramparts and look over the town to the desert.", "See the royal rooms in the Fort Palace Museum."],
      moment: "The view from the ramparts over the gold town.",
      fun: "When the sun is low, the yellow stone makes the fort look like a sandcastle. That is why it is called Sonar Qila, the Golden Fort."
    },
    jsmjain: {
      name: "Jain temples in the fort", photos: "Jain temples Jaisalmer Fort", ll: [26.9128, 70.9122], kind: "heritage",
      visit: { best: "Early, soon after 8 AM", ticket: "Small fee and camera fee at the gate", hours: "8 AM – 12 noon (Incredible India)", duration: "45 min – 1 h" },
      hook: "Seven temples of carved yellow stone, as fine as lace.",
      story: "The seven Jain temples inside the fort were built between the 12th and 15th centuries. A legend says a Jain merchant, Sheth Tharu Shah, started them after Lord Mahavira told him to in a dream.",
      why: "Jain merchants paid for much of Jaisalmer's beauty. The carving here is some of the finest in Rajasthan.",
      feel: ["Leave shoes and leather items at the door.", "Look up at the ceilings: every part is carved.", "Find the many small figures of dancers and musicians on the pillars."],
      moment: "Morning light on the carved pillars, before the crowds."
    },
    sam: {
      name: "Sam Sand Dunes", photos: "Sam Sand Dunes Jaisalmer", wiki: "Sam_Sand_Dunes", ll: [26.8293, 70.5133], kind: "nature",
      visit: { best: "Late afternoon, for sunset", ticket: "Camel rides are paid on the spot. Agree the price first.", hours: "Open all day", duration: "3–3.5 h with the drive" },
      hook: "Real Thar desert: soft dunes, camels and a big red sunset.",
      story: "Sam is about 40 km west of Jaisalmer, near the edge of the Desert National Park. Here the scrub ends and the wind makes long, moving dunes.",
      feel: ["Take a short camel ride over the dunes.", "Walk a little way from the crowd and sit in the sand.", "Watch the colours of the sky change after the sun goes down.", "Listen to the folk music at the camps nearby."],
      moment: "The last minutes of sunset, when the sand turns red.",
      fun: "The desert gets cold quickly after sunset. Carry a warm layer."
    },
    badabagh: {
      name: "Bada Bagh", photos: "Bada Bagh Jaisalmer", wiki: "Bada_Bagh", ll: [26.9573, 70.8879], kind: "heritage",
      visit: { best: "Sunrise", ticket: "Small fee at the gate", hours: "8 AM – 6 PM (travel listings)", duration: "45 min – 1 h" },
      hook: "Rows of royal cenotaphs on a quiet hill.",
      story: "Bada Bagh is a garden with chhatris (memorial pavilions) for the rulers of Jaisalmer, built from the 1500s onwards.",
      feel: ["Walk between the domes and look at the carved ceilings.", "Look out at the wind turbines on the ridge, old and new side by side."],
      moment: "Soft early light on the domes."
    },
    gadisar: {
      name: "Gadisar Lake", photos: "Gadisar Lake Jaisalmer", wiki: "Gadisar_Lake", ll: [26.9076, 70.9273], kind: "nature",
      visit: { best: "Early morning, when it is calm", ticket: "Free. Boat rides are paid.", hours: "8 AM – 6 PM (travel listings)", duration: "45 min – 1 h" },
      hook: "A calm desert lake with stone pavilions on the water.",
      story: "Maharawal Gadsi Singh had this lake built in the 14th century. For hundreds of years it was the town's water supply in the desert.",
      feel: ["Walk in through the carved Tilon ki Pol gate.", "Take a slow boat ride between the pavilions.", "Feed the catfish and watch the birds on the water."],
      moment: "The still water in the morning, with the reflections of the pavilions."
    },
    patwon: {
      name: "Patwon ki Haveli", photos: "Patwon ki Haveli", wiki: "Patwon_Ki_Haveli", ll: [26.9177, 70.9157], kind: "heritage",
      visit: { best: "Late morning", ticket: "Ticket at the gate", hours: "9 AM – 5 PM (travel listings)", duration: "1 h" },
      hook: "Five merchant homes covered in stone carving.",
      story: "A rich trader, Guman Chand Patwa, started the first of these five houses in 1805, one for each of his sons. The work took about 50 years.",
      why: "It shows how Jaisalmer's merchants lived when the caravan trade made them rich: mirror work, painted walls and stone carved like wood.",
      feel: ["Look at the facade from the lane first. Count the balconies.", "Go up to the roof for a view of the fort.", "See the old rooms, clothes and tools inside the museum part."],
      moment: "Standing in the lane, looking up at the carved front."
    },
    jsmstation: {
      name: "Jaisalmer station", photos: "Jaisalmer railway station", ll: [26.9186, 70.9330], kind: "travel",
      hook: "The overnight train to the pink city.",
      story: "The train leaves the desert in the evening and reaches Jaipur before dawn.",
      feel: ["Carry dinner and water for the train.", "Set an alarm. The train reaches Jaipur at about 3:20 AM."],
      moment: "Last look at the golden fort as the train leaves."
    },

    // ---------- Jaipur ----------
    jpstation: {
      name: "Jaipur Junction", photos: "Jaipur Junction railway station", ll: [26.9196, 75.7878], kind: "travel",
      hook: "Arrive in the pink city in the dark, then sleep.",
      story: "Jaipur Junction is the main station of the city. The old walled city is about 15 minutes away by car.",
      feel: ["Book a cab before you get off, or take a prepaid one.", "Go straight to the hotel and sleep."],
      moment: "Quiet streets before dawn."
    },
    jpstay: {
      name: "Alsisar Haveli", photos: "Alsisar Haveli Jaipur", ll: [26.92287, 75.80421], kind: "stay",
      hook: "A nobleman's town house from 1892. Sleep in after the night train.",
      story: "The Thakur of Alsisar, from the Shekhawat Rajput family, built this haveli in 1892 as his family's Jaipur home, so they could attend events at the royal court. It became a heritage hotel in 1994.",
      why: "It is a member of Historic Hotels Worldwide, and it is about a 5-minute walk from the walls of the Pink City.",
      feel: ["Sleep in after the 3:20 AM arrival.", "Walk through the courtyards and gardens.", "Look at the old furniture and the block-printed fabrics in the rooms."],
      moment: "A slow breakfast in the courtyard after a good sleep.",
      eat: [["Breakfast and Rajasthani meals", "The hotel restaurant", "Easy after the night train."]],
      buy: [["Block-printed textiles", "Shops on MI Road, 2 min walk", "Look for hand block prints, not screen prints."]]
    },
    jpstay2: {
      name: "Laxmi Palace Heritage Boutique Hotel", photos: "Bani Park Jaipur heritage hotel", ll: [26.9285, 75.7945], kind: "stay",
      hook: "Your quiet base in Bani Park for the last two nights.",
      story: "Bani Park is a calm, leafy part of Jaipur, just outside the busy old city. Many old family houses here are now small heritage hotels.",
      feel: ["Rest in the garden after the forts.", "Have tea on the roof in the evening."],
      moment: "A quiet evening after a busy day in the old city.",
      eat: [["Breakfast", "In the hotel", "Ask what is included."]]
    },
    jpfood: {
      name: "Lunch or dinner in the old city", photos: "Jaipur restaurant", ll: [26.9208, 75.8227], kind: "food",
      hook: "Rajasthani food after a slow morning.",
      story: "Jaipur's kitchens mix royal Rajput food with street snacks from the old bazaars.",
      feel: ["Try dal baati churma or a Rajasthani thali.", "End with a glass of lassi or a sweet."],
      moment: "The first bite of hot baati with ghee."
    },
    albert: {
      name: "Albert Hall Museum", photos: "Albert Hall Museum Jaipur", wiki: "Albert_Hall_Museum", ll: [26.9116, 75.8195], kind: "heritage",
      visit: { best: "Late afternoon, then see it lit after dark", ticket: "Ticket at the gate", hours: "9 AM – 8 PM (2026 listing)", duration: "1–1.5 h" },
      hook: "An Indo-Saracenic palace of a museum that glows at night.",
      story: "The Prince of Wales laid the foundation stone in 1876. Samuel Swinton Jacob designed it, and it opened as a museum in 1887.",
      why: "It is the oldest museum in Rajasthan. It mixes Indian and European styles, and it has a real Egyptian mummy.",
      feel: ["See the Egyptian mummy and the old carpets.", "Walk in Ram Niwas Garden around the building.", "Stay until dark, when the building is lit."],
      moment: "Just after sunset, when the lights come on."
    },
    amber: {
      name: "Amber Fort", photos: "Amber Fort", wiki: "Amer_Fort", ll: [26.9855, 75.8513], kind: "heritage",
      visit: { best: "As early as you can, before the crowds", ticket: "Ticket at the gate", hours: "From early morning. 2026 listings vary.", duration: "2.5–3 h" },
      hook: "A hilltop palace of mirrors and courtyards above a lake.",
      story: "Raja Man Singh I began the palace in 1592. Amber was the capital of the Kachhwaha rulers until Jai Singh II moved to the new city of Jaipur in 1727.",
      why: "It mixes Rajput and Mughal styles. It is part of the Hill Forts of Rajasthan, a UNESCO World Heritage Site.",
      feel: ["Walk up through Suraj Pol, the sun gate.", "Stand inside Sheesh Mahal, the mirror palace. The small mirrors shine with very little light.", "Look down from the windows at Maota Lake and the garden.", "Find the Ganesh Pol gate with its painted arch."],
      moment: "The first sight of the fort walls on the hill from the road."
    },
    jalmahal: {
      name: "Jal Mahal", photos: "Jal Mahal Jaipur", wiki: "Jal_Mahal", ll: [26.9535, 75.8463], kind: "street",
      visit: { best: "On the way back from Amber", ticket: "Free. You see it from the lakeside path.", hours: "Seen from the promenade", duration: "20 min" },
      hook: "A palace that seems to float on a lake.",
      story: "Jal Mahal stands in Man Sagar Lake. When the lake is full, its lower floors are under water.",
      feel: ["Walk a short way along the lakeside path.", "Take a photo with the Aravalli hills behind."],
      moment: "A calm lake with the palace reflected in it."
    },
    citypalace: {
      name: "City Palace", photos: "City Palace Jaipur", wiki: "City_Palace,_Jaipur", ll: [26.9258, 75.8237], kind: "heritage",
      visit: { best: "At opening, 9:30 AM", ticket: "Ticket at the gate", hours: "9:30 AM – 6:30 PM, last ticket 6 PM (2026 listing)", duration: "1.5–2 h" },
      hook: "The royal home at the heart of the pink city.",
      story: "Sawai Jai Singh II began the palace when he founded Jaipur in 1727. The royal family still lives in Chandra Mahal, one part of it.",
      why: "It shows how the city was planned around the king. The courtyards mix Rajput, Mughal and European ideas.",
      feel: ["Find the four painted gates of Pritam Niwas Chowk. The peacock gate is the most famous.", "See the two huge silver urns in Diwan-i-Khas.", "Look at the royal clothes and arms in the museum rooms."],
      moment: "Standing in front of the peacock gate.",
      fun: "The silver urns carried Ganges water for the Maharaja on a trip to England in 1902."
    },
    jantar: {
      name: "Jantar Mantar", photos: "Jantar Mantar Jaipur", wiki: "Jantar_Mantar,_Jaipur", ll: [26.9248, 75.8246], kind: "heritage",
      visit: { best: "Late morning, on a sunny day", ticket: "Ticket at the gate", hours: "9 AM – 7 PM (2026 listing)", duration: "1 h" },
      hook: "Giant stone instruments that read the sky.",
      story: "Sawai Jai Singh II, a king who loved astronomy, built this observatory. It was finished in 1734.",
      why: "It is a UNESCO World Heritage Site. The instruments still work, using only stone, sun and shadow.",
      feel: ["Watch the shadow move on the big sundial, the Samrat Yantra.", "Take a guide or audio guide. The instruments make sense once someone explains them."],
      moment: "Seeing the time read from a shadow.",
      fun: "The big sundial is about 27 m tall. Its shadow tells the local time to about 2 seconds."
    },
    hawamahal: {
      name: "Hawa Mahal", photos: "Hawa Mahal", wiki: "Hawa_Mahal", ll: [26.9239, 75.8267], kind: "heritage",
      visit: { best: "Afternoon from inside, morning for the front", ticket: "Ticket at the gate", hours: "9 AM – 6:30 PM (2026 listing)", duration: "45 min" },
      hook: "The palace of winds, with hundreds of small windows.",
      story: "Maharaja Sawai Pratap Singh built Hawa Mahal in 1799. The royal women could watch the street through the small windows without being seen.",
      why: "It is the picture most people know of Jaipur. The windows also let cool air move through the building.",
      feel: ["See the front from across the road first.", "Go up inside to the top floors and look down at the street.", "Feel the breeze come through the small windows."],
      moment: "Looking out of a small window at the busy street below."
    },
    bapu: {
      name: "Bapu Bazaar", photos: "Bapu Bazaar Jaipur", ll: [26.9166, 75.8188], kind: "street",
      visit: { best: "Early evening", ticket: "Free", hours: "Shops open from late morning till evening", duration: "1 h" },
      hook: "Pink arcades full of textiles and mojaris.",
      story: "The bazaar runs inside the old city wall. Its shops sell block-printed cloth, quilts, leather shoes and gifts.",
      feel: ["Look for block-printed bedcovers and quilts.", "Try on a pair of mojaris.", "Bargain with a smile."],
      moment: "When the shop lights come on in the evening."
    },
    nahargarh: {
      name: "Nahargarh Fort", photos: "Nahargarh Fort", wiki: "Nahargarh_Fort", ll: [26.9373, 75.8155], kind: "heritage",
      visit: { best: "Late morning, or for sunset", ticket: "Ticket at the gate", hours: "10 AM – 10 PM (2026 listing)", duration: "1.5–2 h" },
      hook: "The best view over the whole pink city.",
      story: "Sawai Jai Singh II built Nahargarh in 1734 on the ridge above Jaipur, to guard the city.",
      feel: ["Look out from the walls over the whole city.", "See Madhavendra Bhawan, a set of matching rooms for the queens.", "Have a cold drink at the café on the walls."],
      moment: "The wide view over Jaipur from the walls."
    },
    jpairport: {
      name: "Jaipur Airport", photos: "Jaipur International Airport", ll: [26.8242, 75.8122], kind: "travel",
      hook: "Home to Bengaluru.",
      story: "The airport is in Sanganer, south of the city. Allow about 45 minutes from the old city in the evening traffic.",
      feel: ["Keep the flight time in mind: 8:45 PM.", "Buy last snacks or sweets at the airport if you forgot any."],
      moment: "Looking back at the lights of the pink city."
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
      departure: { mode: "Train 20486, Sabarmati–Jaisalmer SF Express", when: "Sat 12 Dec, 2:50 PM", where: "Jodhpur Junction → Jaisalmer, arrives 8:30 PM. Reach the station by 2:15 PM.", ref: "", live: { label: "Live train status", url: "https://www.ixigo.com/trains/20486/running-status" } },
      guide: {
        eat: [
          ["Makhaniya lassi", "Shri Mishrilal Hotel, Clock Tower"],
          ["Mawa kachori", "Janta Sweet Home (Nai Sarak) or Rawat Mishthan Bhandar (near the station)"],
          ["Pyaaz kachori and mirchi vada", "Janta Sweet Home, Nai Sarak"],
          ["Egg sandwich", "Omelette Shop, Sardar Market gate"],
          ["Rajasthani thali", "Gypsy, Sardarpura"],
          ["Laal maas or ker sangri with a fort view", "Indique, Pal Haveli rooftop"],
          ["Lunch with a view", "Café Mehran, inside Mehrangarh"]
        ],
        shop: [
          ["Spices and masala tea", "MV Spices, Sardar Market"],
          ["Bandhani and leheriya textiles", "Sardar Market, Tripolia Bazaar"],
          ["Leather mojaris", "Sardar Market, Nai Sarak"],
          ["Lac bangles and silver", "Around the Clock Tower"],
          ["Museum-quality prints, books, textiles", "Mehrangarh Museum shop"],
          ["Antique-style furniture and décor", "Shops near Umaid Bhawan"],
          ["Design gifts and block prints", "Boutiques around Toorji stepwell"]
        ],
        tips: ["Bargain in the markets. Start at about half the first price.", "Fixed-price shops (fort shop, boutiques) cost more but the quality is good.", "Ask shops to pack fragile items well for the train."]
      },
      tips: [
        "Nights in December are cold. Carry a jacket for rooftop dinners.",
        "Jaswant Thada and Umaid Bhawan Museum close at about 5 PM.",
        "On Sat, book one cab from checkout to the station. Keep bags in it."
      ]
    },
    {
      id: "jaisalmer",
      name: "Jaisalmer",
      dates: "12–14 Dec 2026",
      stay: {
        hotel: "WelcomHeritage Mandir Palace",
        address: "Near Bank of Baroda, Gandhi Chowk, Jaisalmer 345001",
        mapsUrl: "https://maps.google.com/?q=WelcomHeritage+Mandir+Palace+Gandhi+Chowk+Jaisalmer",
        checkIn: "Sat 12 Dec, after 2 PM. Your train arrives about 8:30 PM.",
        checkOut: "Mon 14 Dec, before 10 AM. Ask to keep your bags until you leave for the 5 PM train.",
        phone: "9610441554",
        bookingRef: "",
        notes: "Superior room, 2 nights, breakfast included. Welcome drink on arrival, 10% off laundry and one spa session. Non-refundable. Carry Aadhaar, passport or driving licence. Put the booking ID and PNR in Private details."
      },
      arrival: { mode: "Train 20486, Sabarmati–Jaisalmer SF Express", when: "Sat 12 Dec, 8:30 PM", where: "Jaisalmer station (last stop)", ref: "", live: { label: "Live train status", url: "https://www.ixigo.com/trains/20486/running-status" } },
      departure: { mode: "Train 12250, Swarna Nagari Express", when: "Mon 14 Dec, 5:00 PM", where: "Jaisalmer → Jaipur, arrives Tue 3:20 AM. Reach the station by 4:30 PM.", ref: "", live: { label: "Live train status", url: "https://www.ixigo.com/trains/12250/running-status" } },
      tips: [
        "Desert nights in December are cold. Carry a warm layer to the dunes.",
        "The Jain temples are open in the morning only, so go there first.",
        "Agree the price of a camel ride or jeep before you start."
      ]
    },
    {
      id: "jaipur",
      name: "Jaipur",
      dates: "15–18 Dec 2026",
      hotels: [
        {
          name: "Alsisar Haveli", dates: "Tue 15 – Wed 16 Dec 2026",
          address: "Sansar Chandra Road, Jaipur 302001",
          mapsUrl: "https://maps.google.com/?q=Alsisar+Haveli+Sansar+Chandra+Road+Jaipur",
          checkIn: "You arrive about 4 AM on Tue 15 Dec. The room is booked from 14 Dec, so you can go in at once (confirm with the hotel).",
          checkOut: "Wed 16 Dec, 12 PM. Leave bags at reception and collect them before you move.",
          notes: "Heritage haveli from 1892, 5 min walk from the Pink City walls."
        },
        {
          name: "Laxmi Palace Heritage Boutique Hotel", dates: "Wed 16 – Fri 18 Dec 2026",
          address: "D-194/B Jagdish Marg, Bani Park, Jaipur (near Sindhi Camp bus stand)",
          mapsUrl: "https://maps.google.com/?q=Laxmi+Palace+Heritage+Boutique+Hotel+Bani+Park+Jaipur",
          checkIn: "Wed 16 Dec, from 2 PM (hotel listing; confirm with the hotel).",
          checkOut: "Fri 18 Dec, 12 PM. Ask them to keep your bags until you leave for the airport at about 6:30 PM.",
          notes: "About 10 min by cab from Alsisar Haveli."
        }
      ],
      stay: {
        hotel: "Alsisar Haveli, then Laxmi Palace Heritage Boutique Hotel",
        address: "Alsisar Haveli: Sansar Chandra Road, Jaipur 302001. Laxmi Palace: D-194/B Jagdish Marg, Bani Park, Jaipur.",
        checkIn: "Alsisar Haveli: room booked from 14 Dec, so you can go in when you arrive at about 4 AM (confirm with the hotel). Laxmi Palace: from 2 PM on Wed 16 Dec (hotel listing).",
        checkOut: "Alsisar Haveli: Wed 16 Dec, 12 PM. Laxmi Palace: Fri 18 Dec, 12 PM. Ask to keep your bags until you leave for the flight. (Times from hotel listings; confirm with each hotel.)",
        phone: "",
        bookingRef: "",
        notes: "15–16 Dec: Alsisar Haveli. 16–18 Dec: Laxmi Palace Heritage Boutique Hotel, D-194/B Jagdish Marg, Bani Park, near Sindhi Camp bus stand."
      },
      arrival: { mode: "Train 12250, Swarna Nagari Express", when: "Tue 15 Dec, 3:20 AM", where: "Jaipur Junction. The train stops for 10 minutes and goes on to Delhi, so be ready.", ref: "", live: { label: "Live train status", url: "https://www.ixigo.com/trains/12250/running-status" } },
      departure: { mode: "Flight IX 2069, Air India Express", when: "Fri 18 Dec, 8:45 PM", where: "Jaipur Airport (JAI) → Bengaluru, lands 11:10 PM. Leave the city by about 6:30 PM.", ref: "", live: { label: "Live flight status", url: "https://www.flightstats.com/v2/flight-tracker/IX/2069" } },
      tips: [
        "City Palace, Jantar Mantar and Hawa Mahal are a short walk apart in the old city.",
        "Go to Amber Fort early. It gets crowded by late morning.",
        "Bargain in the bazaars. Fixed-price shops cost more but are easier."
      ]
    }
  ],

  // ---------- Days and stops ----------
  days: [
    {
      id: "d1", city: "jodhpur", label: "Thu 10 Dec", date: "2026-12-10",
      mood: "Checked in early. Rest first, then let the old city find you.",
      stops: [
        { id: "land", mins: 45, place: "airport", name: "Landed, cab to hotel", times: { R: "09:30", S2: "09:30" } },
        { id: "bags", mins: 15, place: "hotel", name: "Checked in early", note: "Done. The room was ready.", times: { R: "10:15", S2: "10:15" } },
        { id: "rest1", place: "hotel", name: "Freshen up and rest", note: "Short nap after the early flight.", times: { R: "11:15", S2: "11:15" }, rest: true },
        { id: "bfast1", mins: 45, place: "clocktower", name: "Brunch at the Clock Tower", note: "Makhaniya lassi at Shri Mishrilal. 5 min walk.", times: { R: "12:30", S2: "12:30" } },
        { id: "sardar", place: "sardar", name: "Sardar Market walk", times: { R: "13:15", S2: "13:15" } },
        { id: "toorji-am", place: "toorji", name: "Toorji ka Jhalra stepwell", note: "3 min from hotel.", times: { S2: "14:00" } },
        { id: "rest1b", place: "hotel", name: "Rest at hotel", note: "Skip the afternoon sun.", times: { R: "14:00", S2: "14:30" }, rest: true },
        { id: "jaswant1", place: "jaswant", name: "Jaswant Thada", times: { S2: "15:45" }, closes: "17:00" },
        { id: "rockpark", place: "rockpark", name: "Rao Jodha Desert Rock Park", times: { S2: "16:45" }, closes: "17:30" },
        { id: "toorji-pm", place: "toorji", name: "Toorji stepwell at sunset", times: { R: "16:45" } },
        { id: "clocknight", mins: 60, place: "clocktower", name: "Clock Tower at night", note: "Try the Omelette Shop.", times: { R: "18:30", S2: "19:00" } },
        { id: "dinner1", mins: 90, place: "dinner", name: "Rooftop dinner at hotel", times: { R: "20:00", S2: "20:00" } }
      ]
    },
    {
      id: "d2", city: "jodhpur", label: "Fri 11 Dec", date: "2026-12-11",
      mood: "The fort day. Climb high, then slow down.",
      stops: [
        { id: "bfast2", mins: 45, place: "hotel", name: "Breakfast at hotel", times: { R: "08:30", S2: "08:00" } },
        { id: "fort", place: "fort", name: "Mehrangarh Fort", note: "Take the audio guide.", times: { R: "09:15", S2: "09:00" }, closes: "17:00" },
        { id: "fortlunch", mins: 60, place: "fort", name: "Lunch inside the fort", note: "Fort café with a view.", times: { R: "12:30", S2: "12:15" } },
        { id: "jaswant2", place: "jaswant", name: "Jaswant Thada", times: { R: "13:45" }, closes: "17:00" },
        { id: "mandore", place: "mandore", name: "Mandore Gardens", note: "Cab, about 25 min. The museum is closed on Fridays; the garden is open.", times: { S2: "13:30" } },
        { id: "rest2", place: "hotel", name: "Rest at hotel", note: "Skip the afternoon sun.", times: { R: "15:00", S2: "15:00" }, rest: true },
        { id: "kaylana", place: "kaylana", name: "Kaylana Lake sunset", note: "Cab, about 20 min.", times: { S2: "16:45" } },
        { id: "blue-pm", place: "bluecity", name: "Blue City lanes walk", times: { R: "17:30" } },
        { id: "dinner2", mins: 90, place: "dinner", name: "Dinner with fort view", times: { R: "19:30", S2: "19:30" } }
      ]
    },
    {
      id: "d3", city: "jodhpur", label: "Sat 12 Dec", date: "2026-12-12",
      mood: "One last palace, one big thali, then the desert train.",
      stops: [
        { id: "blue-am", place: "bluecity", name: "Blue City morning walk", note: "Optional.", times: { S2: "07:30" } },
        { id: "pack", mins: 60, place: "hotel", name: "Breakfast and pack", note: "Check out by 9:45 AM.", times: { R: "08:30", S2: "08:45" } },
        { id: "umaid", place: "umaid", name: "Umaid Bhawan Palace Museum", note: "Keep bags in a booked cab.", times: { R: "10:00", S2: "10:00" }, closes: "17:00" },
        { id: "gypsy", mins: 75, place: "lunch", name: "Thali lunch at Gypsy", times: { R: "12:00", S2: "12:00" } },
        { id: "snacks", mins: 30, place: "snacks", name: "Snacks for the train", times: { R: "13:30", S2: "13:30" } },
        { id: "station", place: "station", name: "Train 20486 to Jaisalmer, 2:50 PM", note: "Reach the station by 2:15 PM. Arrives 8:30 PM. Live status is in the City tab.", times: { R: "14:15", S2: "14:15" }, fixed: true },
        { id: "j-arrive", mins: 30, place: "jsmstation", name: "Arrive in Jaisalmer", note: "About 8:30 PM. Take an auto or cab to Gandhi Chowk, about 10 min.", times: { R: "20:30", S2: "20:30" }, afterTrain: true },
        { id: "j-checkin", mins: 60, place: "jsmstay", name: "Check in at Mandir Palace", note: "Welcome drink on arrival. Eat dinner at the hotel and sleep early.", times: { R: "21:00", S2: "21:00" }, afterTrain: true }
      ]
    },
    {
      id: "d4", city: "jaisalmer", label: "Sun 13 Dec", date: "2026-12-13",
      mood: "The golden fort in the cool morning, the dunes at sunset.",
      stops: [
        { id: "j-bfast1", mins: 45, place: "jsmstay", name: "Breakfast", note: "You arrived late last night. No rush.", times: { R: "08:00", S2: "07:45" } },
        { id: "j-jain", place: "jsmjain", name: "Jain temples in the fort", note: "Open 8 AM to noon only, so go first.", times: { R: "08:45", S2: "08:30" }, closes: "12:00" },
        { id: "j-fort", place: "jsmfort", name: "Jaisalmer Fort lanes and ramparts", times: { R: "10:00", S2: "09:45" }, closes: "17:00" },
        { id: "j-lunch1", mins: 60, place: "jsmfood", name: "Lunch on a rooftop", note: "A café with a fort view.", times: { R: "12:00", S2: "12:00" } },
        { id: "j-rest1", place: "jsmstay", name: "Rest", note: "Sleep or sit in the sun before the evening out.", times: { R: "13:15", S2: "13:15" }, rest: true },
        { id: "j-patwon1", place: "patwon", name: "Patwon ki Haveli", note: "Moves here from Monday in this plan.", times: { S2: "14:00" }, closes: "17:00" },
        { id: "j-sam", place: "sam", name: "Sam Sand Dunes for sunset", note: "About 1 hour by car each way. Camel ride, sunset, then back.", times: { R: "15:30", S2: "15:30" } },
        { id: "j-dinner1", mins: 90, place: "jsmfood", name: "Dinner", note: "Or folk music and dinner at a dune camp, if you book one.", times: { R: "19:30", S2: "19:30" } }
      ]
    },
    {
      id: "d5", city: "jaisalmer", label: "Mon 14 Dec", date: "2026-12-14",
      mood: "A slow lake morning, one carved haveli, then the night train.",
      stops: [
        { id: "j-badabagh", place: "badabagh", name: "Bada Bagh cenotaphs", note: "Optional early outing. About 15 min by car.", times: { S2: "08:00" }, closes: "18:00" },
        { id: "j-bfast2", mins: 45, place: "jsmstay", name: "Breakfast and pack", note: "Check-out is before 10 AM.", times: { R: "08:15", S2: "09:00" } },
        { id: "j-checkout", mins: 15, place: "jsmstay", name: "Check out, leave bags at the desk", note: "Ask for a late check-out if you want to rest in the room.", times: { R: "09:15", S2: "09:45" } },
        { id: "j-gadisar", place: "gadisar", name: "Gadisar Lake", note: "Take a short boat ride.", times: { R: "09:30", S2: "10:15" }, closes: "18:00" },
        { id: "j-patwon", place: "patwon", name: "Patwon ki Haveli", times: { R: "11:00" }, closes: "17:00" },
        { id: "j-lunch2", mins: 60, place: "jsmfood", name: "Lunch", times: { R: "12:30", S2: "12:00" } },
        { id: "j-rest2", place: "jsmstay", name: "Rest, then collect your bags", note: "Rest in the lobby or on the roof. Buy dinner and water for the train.", times: { R: "13:45", S2: "13:15" }, rest: true },
        { id: "j-train", place: "jsmstation", name: "Train 12250 to Jaipur, 5:00 PM", note: "Swarna Nagari Express. Reach the station by 4:30 PM. Arrives 3:20 AM. Live status is in the City tab.", times: { R: "16:30", S2: "16:30" }, fixed: true }
      ]
    },
    {
      id: "d6", city: "jaipur", label: "Tue 15 Dec", date: "2026-12-15",
      mood: "Arrive before dawn, sleep, and meet the pink city in the evening.",
      stops: [
        { id: "p-arrive", mins: 45, place: "jpstation", name: "Arrive in Jaipur, 3:20 AM", note: "Train 12250 stops only 10 minutes. Cab straight to Alsisar Haveli.", times: { R: "03:20", S2: "03:20" } },
        { id: "p-sleep", place: "jpstay", name: "Sleep in", note: "Nothing planned before lunch.", times: { R: "04:15", S2: "04:15" }, rest: true },
        { id: "p-lunch1", mins: 75, place: "jpfood", name: "Late lunch", times: { R: "13:00", S2: "13:00" } },
        { id: "p-albert", place: "albert", name: "Albert Hall Museum, then the lights", note: "Stay until it is lit after dark.", times: { R: "16:30", S2: "16:30" }, closes: "20:00" },
        { id: "p-dinner1", mins: 90, place: "jpfood", name: "Dinner", times: { R: "19:30", S2: "19:30" } }
      ]
    },
    {
      id: "d7", city: "jaipur", label: "Wed 16 Dec", date: "2026-12-16",
      mood: "The mirror palace on the hill, then a lazy afternoon.",
      stops: [
        { id: "p-bfast2", mins: 45, place: "jpstay", name: "Early breakfast", note: "Alsisar Haveli check-out is at 12 PM. Pack first and leave bags at reception.", times: { R: "07:30", S2: "07:30" } },
        { id: "p-amber", place: "amber", name: "Amber Fort", note: "About 30–40 min by car. Go early.", times: { R: "08:30", S2: "08:30" } },
        { id: "p-jalmahal", mins: 20, place: "jalmahal", name: "Jal Mahal photo stop", note: "On the way back.", times: { R: "11:45", S2: "11:45" } },
        { id: "p-lunch2", mins: 60, place: "jpfood", name: "Lunch", times: { R: "12:30", S2: "12:30" } },
        { id: "p-rest2", place: "jpstay2", name: "Move to Laxmi Palace, then rest", note: "Collect your bags at Alsisar Haveli first. About 10 min by cab to Bani Park. Check-in from 2 PM.", times: { R: "14:00", S2: "14:00" }, rest: true },
        { id: "p-nahargarh1", place: "nahargarh", name: "Nahargarh Fort at sunset", times: { S2: "16:15" }, closes: "22:00" },
        { id: "p-dinner2", mins: 90, place: "jpfood", name: "Dinner", times: { R: "19:30", S2: "19:30" } }
      ]
    },
    {
      id: "d8", city: "jaipur", label: "Thu 17 Dec", date: "2026-12-17",
      mood: "The old city on foot: the king's home, his stone clocks and the palace of winds.",
      stops: [
        { id: "p-bfast3", mins: 45, place: "jpstay2", name: "Breakfast", times: { R: "08:30", S2: "08:30" } },
        { id: "p-citypalace", place: "citypalace", name: "City Palace", times: { R: "09:30", S2: "09:30" }, closes: "18:30" },
        { id: "p-jantar", place: "jantar", name: "Jantar Mantar", note: "Next door to City Palace.", times: { R: "11:45", S2: "11:45" }, closes: "19:00" },
        { id: "p-lunch3", mins: 60, place: "jpfood", name: "Lunch", times: { R: "13:00", S2: "13:00" } },
        { id: "p-rest3", place: "jpstay2", name: "Rest", times: { R: "14:15", S2: "14:15" }, rest: true },
        { id: "p-hawa", place: "hawamahal", name: "Hawa Mahal", note: "A short walk from Jantar Mantar.", times: { R: "16:00", S2: "16:00" }, closes: "18:30" },
        { id: "p-bapu", place: "bapu", name: "Bapu Bazaar shopping", times: { S2: "17:00" } },
        { id: "p-dinner3", mins: 90, place: "jpfood", name: "Dinner", times: { R: "19:30", S2: "19:30" } }
      ]
    },
    {
      id: "d9", city: "jaipur", label: "Fri 18 Dec", date: "2026-12-18",
      mood: "One last view over the pink city, then home.",
      stops: [
        { id: "p-bfast4", mins: 60, place: "jpstay2", name: "Slow breakfast and pack", note: "Check out by 12 PM. Ask Laxmi Palace to keep your bags until evening.", times: { R: "08:30", S2: "08:30" } },
        { id: "p-nahargarh", place: "nahargarh", name: "Nahargarh Fort", note: "Optional. The best view over Jaipur.", times: { R: "10:30" }, closes: "22:00" },
        { id: "p-lunch4", mins: 75, place: "jpfood", name: "Last Rajasthani lunch", times: { R: "13:00", S2: "13:00" } },
        { id: "p-rest4", place: "jpstay2", name: "Slow afternoon", note: "Café, hotel lobby or last small shopping.", times: { R: "14:30", S2: "14:30" }, rest: true },
        { id: "p-airport", place: "jpairport", name: "Leave for the airport", note: "Flight IX 2069 at 8:45 PM. Live status is in the City tab.", times: { R: "18:30", S2: "18:30" }, fixed: true }
      ]
    }
  ]
};
