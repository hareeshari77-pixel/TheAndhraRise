# What's new on TheAndhraRise

Newest version first. Each version is on its own GitHub branch; nothing reaches the live site until you merge it.

## Version 6 — "On this day" and Amaravati news to 30 Dec (31 Dec 2026)

**What changed**
- New **"On this day"** section on the home page, just above "This week in Amaravati":
  - shows events from the Telugu lands that happened on today's date, in any year;
  - if today has fewer than three, it adds the next few days, marked "Coming up";
  - each card links to its era chapter and its source, in English or Telugu;
  - it changes by itself every day, so there is a reason to come back daily.
- **Amaravati log: three new entries for 30 Dec 2026** (now 304):
  - APCRDA: farm loans of up to ₹1.5 lakh waived for families who gave land in the second pooling phase (Eenadu);
  - Minister Narayana sets August 2028 as the deadline to finish the capital's works (OneIndia Telugu);
  - BITS Pilani's Amaravati AI+ campus will make AI the major for every engineering student from 2027-28 (Elets).

**What I tested**
- Home page at 1280 px (English, then switched to Telugu) and at 390 px in Kalamkari + Telugu: the section shows "31 December" with 3 cards and no errors.
- amaravati.json contains the new entries.

**Check on your phone**
- Open the home page and scroll down to "On this day". Tomorrow it should show 1 January events.
- Open Amaravati and look at the latest entries.

## Version 5 — Places of each era, 11 new places (31 Dec 2026)

**What changed**
- Every chapter page (all 22 eras) now has a **"Places of this era"** section: the sites linked to that period, each with its role then (for example "Charminar: built 1591 at the heart of the new city") and an "On the map →" link that opens the 3D explore map on it.
- A button under that section opens the **Places page already filtered to that era** (`places.html?era=qutb-shahi`). The Places page also understands `?q=` and `?s=AP|TG` links.
- **11 new places, each with a source link** (now 240 in all): Laknavaram lake, Bavikonda, Vemulawada, Purani Haveli, Phanigiri, Rollapadu sanctuary, Pocharam lake, Narsapur (crochet lace), Pedana (Kalamkari), Pembarthi (brass work) and Durgam Cheruvu.
- Search on the Places page now puts whole-word matches first: "lace" brings up Narsapur before any "palace".

**What I tested**
- The Qutb Shahi chapter on desktop and on a phone in Night Ghat: 13 era places shown; the button opens Places filtered to 10 places, with the era already chosen.
- Searching "lace" puts Narsapur first. No page errors.

**Check on your phone**
- Open any chapter, scroll to "Places of this era", tap one place, then tap the button to see them all.

## Version 4 — Kalamkari look and five new events (31 Dec 2026)

**What changed**
- A fourth look, **Kalamkari / కలంకారీ**, joins Godavari Morning, Palm Leaf and Night Ghat in the palette menu:
  - an unbleached-cotton background with a faint block-printed flower pattern;
  - cards and buttons drawn with a black "kalam" outline and an inner madder-red line;
  - indigo headings, and a red-and-indigo double band under the top bar.
- **Five new dated events, each with its own source** (now 910 in all):
  - 10 May 2018: Rythu Bandhu launched at Dharmarajupalli, Karimnagar (Telangana Today).
  - 3 Jan 2021: Covaxin from Hyderabad's Bharat Biotech approved for emergency use (Bharat Biotech press release).
  - 5 Feb 2022: the Statue of Equality at Muchintal dedicated (PIB).
  - 28 Mar 2022: the rebuilt Yadadri temple reopens (Telangana Today).
  - 14 Apr 2023: the 125-ft Ambedkar statue unveiled beside Hussain Sagar (Telangana Today).
- The events tool can now store a non-Wikipedia source (a news site or official release) for each event.

**What I tested**
- Kalamkari on the home page, Places, the Kakatiya chapter and the atlas at 1280 px, and on Born in and Quiz at 390 px: no page errors.
- Choosing Kalamkari from the palette menu applies it and is remembered.
- Born in 2022 now shows the Statue of Equality and Yadadri.

**Check on your phone**
- Tap the palette button, pick Kalamkari, then open a chapter page and the quiz.
- Open Born in… for 2021 or 2022.

## Version 3 — Places page (31 Dec 2026)

**What changed**
- New **Places** page (`places.html`): all 229 places in one browsable page.
  - Search by name, district, craft or era (English or Telugu).
  - Filter chips for 11 kinds of place (temples, forts, ancient sites, crafts, nature, rivers and more), each with a count.
  - Andhra Pradesh / Telangana switch and an era drop-down.
  - A small dot map of both states: tap a dot and the page jumps to that place's card.
  - Each card shows English and Telugu names, a short description, the eras it belongs to, a source link (for newly added places) and "On the map →".
- **"On the map →" opens the 3D explore map straight on that place** (new deep link `map.html#explore/place/<id>`).
- "Places" added to the top menu and footer on every page, including all 22 era chapters, plus a new tile on the home page and an entry in the sitemap.
- The look switch button is now visible on dark headers too (atlas page).

**What I tested**
- Desktop (1280 px) and phone (390 px), Godavari Morning and Night Ghat looks, English and Telugu: no page errors.
- Filters: Forts chip → 17 places; search "toys" → Etikoppaka.
- Tapping the Cheriyal dot scrolls to and highlights its card.
- `map.html#explore/place/cheriyal` opens the explore map with the Cheriyal card and its source link.

**Check on your phone**
- Open Places from the menu, tap a few chips and the AP/TG switch, then tap "On the map →" on any card.
- Switch to తెలుగు and try a Telugu search.

## Version 2 · 31 Dec 2026 · branch `feature/v2-history` (includes version 1)

**What changed**
- **Amaravati log:** one new entry, *28 Dec 2026, HUDCO signs a loan agreement of up to $300 million with the Asian Infrastructure Investment Bank* for capital roads, water, sewerage, drainage, utility corridors and cycle paths (source: PSU Watch; marked "date to confirm" because the article gives only the publishing date). I also checked other news from 27–30 December; a ministers' study tour of amusement parks was left out as routine, per the update rules. The log now has 301 entries.
- **History:** three new dated events, each with a source: the Andhra Mahasabha's Chilkur session under Ravi Narayana Reddy (3 June 1941), Nehru laying the foundation of the first Regional Engineering College at Warangal, now NIT Warangal (10 Oct 1959), and Karnam Malleswari's world weightlifting title in Istanbul (17 Nov 1994). The site now has 905 events, and the counts on the home page, Atlas and About were updated.
- **Places:** 14 new places on the map (Today's map → search), each with a source link in its card:
  - Crafts and weaves: Etikoppaka toys, Dharmavaram silk, Venkatagiri saris, Nirmal toys, Cheriyal scrolls, Gadwal saris, Narayanpet saris.
  - Heritage: Bhimunipatnam's Dutch settlement, Paigah Tombs, Taramati Baradari, the Hussain Sagar Buddha, NIT Warangal.
  - Nature: Bhavani Island, Kinnerasani sanctuary.
- Place cards on the map now show a "Source" link when a place has one.

**What I tested**
- Searched "Etikoppaka" on Today's map: the card shows the district, description and the source link.
- Born in… for 1994 now shows Malleswari's world title. The Amaravati data file loads with the new entry. No script errors.

**Check on your phone**
- Today's map → search "Cheriyal" or "Bhavani Island" and tap the Source link.
- Born in… → 1941 or 1959.

## Version 1 · 31 Dec 2026 · branch `feature/themes-v1`

**What changed**
- Two new looks alongside Godavari Morning, chosen from a palette button in the header of every page (next to English / తెలుగు). The choice is remembered on that phone or computer.
  - **Palm Leaf (తాటాకు):** parchment pages with faint ruled lines like a palm-leaf manuscript, soot-brown ink, vermilion buttons, inked serif headings, and slightly aged illustrations.
  - **Night Ghat (రాత్రి రేవు):** deep teal-black pages with lamp-gold highlights. The maps stay light, like a map lit on a table, with a warm glow around them. The Atlas switches to its own built-in dark mode.
- The 3D pages (3D story and the Amaravati 3D flight) always stay in Godavari Morning, because their 3D scenes are drawn in daylight colours. The look menu says so on those pages.
- Home page journey: the map now fades softly into the text panel instead of ending at a hard edge (in every look).
- The 22 era chapter pages were rebuilt so they pick up the chosen look.

**What I tested**
- Home (hero, journey, tiles), an era chapter, Born in, Quiz, Amaravati and Atlas in Palm Leaf and Night Ghat, on desktop (1280 px) and phone (390 px). No script errors.
- The look menu opens, switches and remembers the choice; on the 3D story page Night Ghat is ignored as intended.

**Check on your phone**
- Tap the palette button at the top, try Palm Leaf and Night Ghat, then scroll the home page journey and open one era chapter.
- Open Born in… and the quiz in Night Ghat to check the text is easy to read.
