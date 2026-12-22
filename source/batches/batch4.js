// Batch 4 tariffs — researched 24 Nov 2026 from web search results (official sites could not be fetched).
// See each entry's note/src. Where a waiting-speed threshold was not published, slowKmh is the speed at
// which the time rate equals the distance rate (how meters normally switch).
CITIES.push(
  { id: "syd", name: "Sydney", cc: "AU", lat: -33.8688, lon: 151.2093, r: 40, currency: "AUD", units: "km",
    flag: 5.17, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.61], [12, 2.37]], timeSec: 60, timeAmt: 1.13, slowKmh: 26, both: false, min: 0,
    alts: [{ label: "Night (22:00–06:00)", from: 22, to: 6, days: "all", tiers: [[0, 3.10], [12, 2.82]] }],
    opt: [["Peak hiring charge (Fri/Sat & pre-holiday nights from 22:00)", 2.65], ["Passenger service levy", 1.32]],
    conf: "reported", asOf: "NSW Fares Order 2026 (from 1 Jun 2026)",
    note: "NSW maximum rank-and-hail fares; the night rate applies to trips starting 22:00–06:00 and waiting time is charged below 26 km/h. Tolls are extra; the hiring charge comes from an unsigned copy of the 2026 order, so check the sticker.",
    src: "https://www.transport.nsw.gov.au/system/files/media/documents/2026/UNSIGNED%20Point%20to%20Point%20Transport%20(Fares)%20Order%202026.pdf" },
  { id: "mel", name: "Melbourne", cc: "AU", lat: -37.8136, lon: 144.9631, r: 40, currency: "AUD", units: "km",
    flag: 5.40, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.10]], timeSec: 60, timeAmt: 0.70, slowKmh: 21, both: false, min: 0,
    alts: [
      { label: "Peak (Fri/Sat night)", from: 0, to: 4, days: "sat", flag: 8.00, tiers: [[0, 2.55]], timeAmt: 0.85 },
      { label: "Peak (Sat/Sun night)", from: 22, to: 24, days: "sat", flag: 8.00, tiers: [[0, 2.55]], timeAmt: 0.85 },
      { label: "Peak (Sat/Sun night)", from: 0, to: 4, days: "sun", flag: 8.00, tiers: [[0, 2.55]], timeAmt: 0.85 },
      { label: "Overnight (17:00–09:00)", from: 17, to: 9, days: "all", flag: 6.75, tiers: [[0, 2.30]], timeAmt: 0.80 }
    ],
    opt: [["High-occupancy (5+ passengers)", 17.80]],
    conf: "reported", asOf: "1 Jul 2026 (reported)",
    note: "Maximum unbooked fares: day 09:00–17:00, overnight 17:00–09:00, peak Fri & Sat nights 22:00–04:00 (Friday 22:00–24:00 is not modelled here). Airport rank fee, CityLink/EastLink tolls and the state trip levy are added on top.",
    src: "https://www.cabfare.com/au/taxi-fare-calculator/melbourne" },
  { id: "yvr", name: "Vancouver", cc: "CA", lat: 49.2827, lon: -123.1207, r: 30, currency: "CAD", units: "km",
    flag: 3.75, inclKm: 0.04595, stepKm: 0.04595, tiers: [[0, 2.1763]], timeSec: 9.25, timeAmt: 0.10, slowKmh: 18, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "official", asOf: "PTB Metro Vancouver common rate (date unconfirmed)",
    note: "Passenger Transportation Board common rate, GST included: $3.75 flag, then 10¢ per 45.95 m (about $2.18/km) or 10¢ per 9.25 s waiting ($38.93/h). Trips leaving YVR use flat zone fares instead of the meter.",
    src: "https://ptboard.bc.ca/rule-9-common-rate-metro-vancouver" },
  { id: "yul", name: "Montreal", cc: "CA", lat: 45.5019, lon: -73.5674, r: 30, currency: "CAD", units: "km",
    flag: 4.10, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.05]], timeSec: 60, timeAmt: 0.77, slowKmh: 23, both: false, min: 0,
    alts: [{ label: "Night (23:00–05:00)", from: 23, to: 5, days: "all", flag: 4.70, tiers: [[0, 2.35]], timeAmt: 0.89 }],
    opt: [],
    conf: "reported", asOf: "2026 (reported)",
    note: "Rates set by the Commission des transports du Québec, as reported for 2026; night tariff 23:00–05:00. A mandatory $1.05 per-trip fee is reported, usually already in the meter total.",
    src: "https://citiesinsider.com/country/canada/montreal/taxis-and-ridesharing/fr" },
  { id: "bos", name: "Boston", cc: "US", lat: 42.3601, lon: -71.0589, r: 25, currency: "USD", units: "mi",
    flag: 2.60, inclKm: 0.22992, stepKm: 0.22992, tiers: [[0, 1.7398]], timeSec: 10, timeAmt: 28 / 360, slowKmh: 16, both: false, min: 0,
    alts: [],
    opt: [["Toll to Logan (from Boston proper)", 2.75]],
    conf: "official", asOf: "Boston Police Hackney rates (current page)",
    note: "City meter: $2.60 for the first 1/7 mile, 40¢ each further 1/7 mile ($2.80/mi), waiting $28/hour; tolls extra. Trips from Logan add the Massport fee and tunnel toll (reported about $4–5 together).",
    src: "https://police.boston.gov/taxi-rates/" },
  { id: "was", name: "Washington DC", cc: "US", lat: 38.9072, lon: -77.0369, r: 25, currency: "USD", units: "mi",
    flag: 4.00, inclKm: 0, stepKm: 0.201168, tiers: [[0, 1.5907]], timeSec: 10, timeAmt: 25 / 360, slowKmh: 16, both: false, min: 0,
    alts: [],
    opt: [["Snow emergency (per trip)", 15.00], ["Per-trip surcharge (reported)", 1.00]],
    conf: "official", asOf: "DFHV fares from 2 Aug 2024",
    note: "DFHV street-hail fares: $4.00 flag drop and $2.56 per mile. The $25/hour waiting rate is the pre-2024 figure and could not be confirmed; DFHV also announced a flat $1 added to metered trips.",
    src: "https://dfhv.dc.gov/release/changes-taxi-fares-effective-august-2" },
  { id: "mco", name: "Orlando", cc: "US", lat: 28.5384, lon: -81.3789, r: 35, currency: "USD", units: "mi",
    flag: 3.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.4913]], timeSec: 60, timeAmt: 0.40, slowKmh: 16, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no official tariff found",
    note: "No official Orange County rate card was found; guides quote a $3.50–6.50 start and $2.40–3.00 per mile depending on the company. These are placeholders: check the rate on the cab door or use Lyft/Uber.",
    src: "https://www.taxi-calculator.com/taxi-rate-orlando/406" },
  { id: "hnl", name: "Honolulu", cc: "US", lat: 21.2810, lon: -157.8370, r: 25, currency: "USD", units: "mi",
    flag: 4.38, inclKm: 0, stepKm: 0.160934, tiers: [[0, 2.6098]], timeSec: 60, timeAmt: 0.746, slowKmh: 17, both: false, min: 0,
    alts: [],
    opt: [],
    auto: [["Fuel surcharge", 2.60]],
    conf: "reported", asOf: "City rule §9-1-13, Jan 2023",
    note: "City maximum Rate 1 as published by Charley's Taxi: $4.38 flag, 42¢ per 1/10 mile, 74.6¢ per minute, plus a $2.60 fuel surcharge per trip. Companies may charge less, and baggage fees can apply.",
    src: "https://charleystaxi.com/wp-content/uploads/2023/08/Meter-Rates.pdf" },
  { id: "cpt", name: "Cape Town", cc: "ZA", lat: -33.9249, lon: 18.4241, r: 30, currency: "ZAR", units: "km",
    flag: 25, inclKm: 0, stepKm: 0.1, tiers: [[0, 18]], timeSec: 10, timeAmt: 80 / 360, slowKmh: 4, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no official tariff found",
    note: "Metered-taxi companies set their own rates and sources conflict (about R20–25 start and R12–18/km); these are placeholders. Confirm the rate before you go, or use Uber/Bolt.",
    src: "https://www.taxi-calculator.com/taxi-fare-cape-town/371" },
  { id: "jnb", name: "Johannesburg", cc: "ZA", lat: -26.2041, lon: 28.0473, r: 40, currency: "ZAR", units: "km",
    flag: 25, inclKm: 0, stepKm: 0.1, tiers: [[0, 15]], timeSec: 60, timeAmt: 0, slowKmh: 10, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no official tariff found",
    note: "No regulated meter tariff found; guides quote R15–25 start and R10–15/km. These are placeholders with no waiting rate. Agree the price first or use Uber/Bolt.",
    src: "https://gobytaxi.com/africa/south-africa/gauteng/johannesburg" },
  { id: "nbo", name: "Nairobi", cc: "KE", lat: -1.2921, lon: 36.8219, r: 30, currency: "KES", units: "km",
    flag: 300, inclKm: 0, stepKm: 0.1, tiers: [[0, 150]], timeSec: 60, timeAmt: 0, slowKmh: 10, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no meter tariff",
    note: "Nairobi taxis are generally unmetered: agree the price before you get in, or use Uber/Bolt, which are usually much cheaper. These rates are placeholders.",
    src: "https://www.gobytaxi.com/africa/kenya/nairobi-area/jomo-kenyatta-international-airport" },
  { id: "kul", name: "Kuala Lumpur", cc: "MY", lat: 3.1390, lon: 101.6869, r: 30, currency: "MYR", units: "km",
    flag: 3.00, inclKm: 1, stepKm: 0.2, tiers: [[0, 1.25]], timeSec: 36, timeAmt: 0.25, slowKmh: 20, both: false, min: 0,
    alts: [{ label: "Night +50% (00:00–06:00)", from: 0, to: 6, days: "all", mult: 1.5 }],
    opt: [],
    conf: "reported", asOf: "2015/16 budget-taxi structure",
    note: "Budget (red/white) taxi meter: RM3 start, then 25 sen per 200 m or per 36 s; 50% extra from midnight to 6am. No newer schedule was found, and many drivers prefer to quote a price, so insist on the meter or use Grab.",
    src: "https://paultan.org/2016/09/14/teks1m-rides-to-be-cheaper-from-october-new-fare-in-line-with-budget-taxis-gold-colour-to-be-phased-out" },
  { id: "mnl", name: "Manila", cc: "PH", lat: 14.5995, lon: 120.9842, r: 25, currency: "PHP", units: "km",
    flag: 50, inclKm: 0, stepKm: 0.1, tiers: [[0, 13.50]], timeSec: 60, timeAmt: 2, slowKmh: 999, both: true, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "₱50 flag from Mar 2024; per-km/min from 2017",
    note: "Regular (white) taxis: ₱50 flag-down (LTFRB, 2024) plus ₱13.50/km and ₱2 per minute of travel time (2017 structure, not reconfirmed). Some meters still show older rates; a ₱60 flag-down petition was pending.",
    src: "https://www.sunstar.com.ph/davao/taxi-flag-down-rate-now-p50" },
  { id: "tpe", name: "Taipei", cc: "TW", lat: 25.0330, lon: 121.5654, r: 25, currency: "TWD", units: "km",
    flag: 85, inclKm: 1.25, stepKm: 0.2, tiers: [[0, 25]], timeSec: 60, timeAmt: 5, slowKmh: 5, both: false, min: 0,
    alts: [{ label: "Night (23:00–06:00, +NT$20)", from: 23, to: 6, days: "all", flag: 105 }],
    opt: [["Lunar New Year surcharge", 30]],
    conf: "reported", asOf: "Apr 2023 (still current Sept 2026)",
    note: "NT$85 for the first 1.25 km, then NT$5 per 200 m; NT$5 per 60 s below 5 km/h. NT$20 is added to rides starting 23:00–06:00; a rise to NT$110 was proposed in Sept 2026 but not approved.",
    src: "https://cars.tvbs.com.tw/car-news/109576" },
  { id: "osa", name: "Osaka", cc: "JP", lat: 34.6937, lon: 135.5023, r: 25, currency: "JPY", units: "km",
    flag: 600, inclKm: 1.2, stepKm: 0.231, tiers: [[0, 432.9]], timeSec: 85, timeAmt: 100, slowKmh: 10, both: false, min: 0,
    alts: [{ label: "Late night +20% (22:00–05:00)", from: 22, to: 5, days: "all", mult: 1.2 }],
    opt: [["Pickup fee (booked)", 300]],
    conf: "reported", asOf: "5 Nov 2025",
    note: "Osaka-area standard car: ¥600 for 1.2 km, ¥100 per 231 m, or ¥100 per 1 min 25 s below 10 km/h. Some firms offer a ¥500 short-trip start, and MK is cheaper; the 20% late-night surcharge and booking fee are the usual Kansai rules, not confirmed for Osaka in the sources.",
    src: "https://www.nikkei.com/article/DGXZQOUF064XX0W5A001C2000000/" },
  { id: "kyo", name: "Kyoto", cc: "JP", lat: 35.0116, lon: 135.7681, r: 20, currency: "JPY", units: "km",
    flag: 500, inclKm: 0.9, stepKm: 0.255, tiers: [[0, 392.16]], timeSec: 95, timeAmt: 100, slowKmh: 10, both: false, min: 0,
    alts: [{ label: "Late night +20% (22:00–05:00)", from: 22, to: 5, days: "all", mult: 1.2 }],
    opt: [["Pickup fee (booked)", 300]],
    conf: "reported", asOf: "6 Aug 2025",
    note: "Kyoto city area: ¥500 for 0.9 km, ¥100 per 255 m, or ¥100 per 1 min 35 s below 10 km/h; 20% extra 22:00–05:00. MK Taxi charges about 6% less (¥470 start).",
    src: "https://www.hankyu-taxi.co.jp/upload/topics/252/file.pdf" },
  { id: "sha", name: "Shanghai", cc: "CN", lat: 31.2304, lon: 121.4737, r: 35, currency: "CNY", units: "km",
    flag: 14, inclKm: 3, stepKm: 0.1, tiers: [[0, 2.7], [15, 4.05]], timeSec: 240, timeAmt: 4.05, slowKmh: 22, both: false, min: 0,
    alts: [{ label: "Night +30% (23:00–05:00)", from: 23, to: 5, days: "all", mult: 1.3 }],
    opt: [],
    conf: "official", asOf: "2024 city guide",
    note: "¥14 for the first 3 km (¥16 in Touran/electric cabs), ¥2.7/km after, 30% extra 23:00–05:00; low-speed time is billed as 1.5 km of distance every 4 minutes. The 50% surcharge beyond 15 km is reported by guides, not the city page.",
    src: "https://english.shanghai.gov.cn/en-Transportation/20240102/44f499a17b324b25996f2d58fcbf5f23.html" },
  { id: "pek", name: "Beijing", cc: "CN", lat: 39.9042, lon: 116.4074, r: 40, currency: "CNY", units: "km",
    flag: 13, inclKm: 3, stepKm: 0.1, tiers: [[0, 2.3], [15, 3.45]], timeSec: 300, timeAmt: 2.3, slowKmh: 12, both: false, min: 0,
    alts: [{ label: "Night +20% (23:00–05:00)", from: 23, to: 5, days: "all", mult: 1.2 }],
    opt: [["Fuel surcharge", 1], ["Airport expressway toll", 10]],
    conf: "reported", asOf: "city page 2020, guides 2025–26",
    note: "¥13 for the first 3 km, ¥2.3/km after (50% more beyond 15 km), 20% extra 23:00–05:00; slow traffic below 12 km/h costs ¥2.3 per 5 minutes. Tolls are extra and sources disagree on the ¥1–3 fuel surcharge.",
    src: "https://english.beijing.gov.cn/livinginbeijing/Transportationlive/202005/t20200513_1895911.html" },
  { id: "tbs", name: "Tbilisi", cc: "GE", lat: 41.7151, lon: 44.8271, r: 20, currency: "GEL", units: "km",
    flag: 3.30, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.20]], timeSec: 60, timeAmt: 0, slowKmh: 10, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no meter tariff",
    note: "Street taxis are mostly unmetered: agree the price before you get in, or use Bolt or Yandex Go (upfront prices; short central rides about ₾5–15). These rates are placeholders.",
    src: "https://wander-lush.org/taxi-tbilisi/" },
  { id: "bus", name: "Batumi", cc: "GE", lat: 41.6168, lon: 41.6367, r: 15, currency: "GEL", units: "km",
    flag: 3.30, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.20]], timeSec: 60, timeAmt: 0, slowKmh: 10, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no meter tariff",
    note: "No meter tariff exists: agree the price first or use Bolt/Yandex Go; city rides are reported at about ₾5–8. Placeholder rates copied from Tbilisi.",
    src: "https://vc.ru/life/2728456-taksi-v-gruzii-2026" }
);
Object.assign(AIRPORTS, {
  syd: [
    { route: "SYD Airport rank → Sydney CBD", price: "A$60 fixed (maxi taxi A$80)", fixed: true, conf: "official", note: "Fixed-fare trial from 3 Nov 2025 for rank trips to the CBD zone, with tolls and airport fees included; booked trips and other destinations use the meter.", src: "https://www.pointtopoint.nsw.gov.au/safety-and-compliance/fixed-fare-trial" }
  ],
  mel: [
    { route: "MEL Airport ↔ CBD", price: "Meter + airport rank fee + CityLink toll", fixed: false, conf: "reported", note: "No fixed fare; no current verified total was found. The rank fee is passed through from the airport.", src: "https://safetransport.vic.gov.au/on-the-road/cpv-driver-accreditation/fares-and-levies/" }
  ],
  yvr: [
    { route: "YVR → Downtown / Canada Place zone", price: "C$46 flat", fixed: true, conf: "reported", note: "Zone flat fare from YVR only (airport charge included, tip not); trips to the airport are metered.", src: "https://www.destinationvancouver.com/inspirations/events/vancouver-airport-to-downtown" }
  ],
  yul: [
    { route: "YUL → Downtown zone", price: "C$49.45 flat (C$56.70 23:00–05:00)", fixed: true, conf: "reported", note: "Flat fare applies only within the downtown zone; other destinations use the meter.", src: "https://citiesinsider.com/country/canada/montreal/airports-&-transport/en" }
  ],
  bos: [
    { route: "Logan (BOS) ↔ Downtown/Back Bay", price: "Meter, about US$25–45 plus tip", fixed: false, conf: "reported", note: "No official flat fare; Massport fee and tunnel toll are added (about $4–5 from the airport, $2.75 toll to it).", src: "https://www.nomadlawyer.org/boston-logan-airport-taxi-to-downtown-fares-tips" }
  ],
  was: [
    { route: "Reagan National (DCA) → Downtown DC", price: "Meter + US$2.50 airport surcharge", fixed: false, conf: "reported", note: "Surcharge figure from a fare site checked Jan 2025; cabs at the DCA rank may be licensed outside DC, so the meter rate can differ.", src: "https://www.taxi-calculator.com/taxi-fare-washington-dc/282" }
  ],
  mco: [
    { route: "MCO Airport ↔ Downtown / Disney", price: "Meter; no verified fare found", fixed: false, conf: "none", note: "Some companies offer flat rates to popular destinations; ask before you leave.", src: "https://www.welcomepickups.com/orlando/taxi/" }
  ],
  hnl: [
    { route: "HNL Airport → Waikiki", price: "Meter, about US$50–55", fixed: false, conf: "reported", note: "Typical meter fare quoted by Charley's Taxi; some companies offer flat rates (e.g. $38 minivan when booked).", src: "https://charleystaxi.com/?p=75900" }
  ],
  cpt: [
    { route: "CPT Airport → City Centre", price: "About R200–350", fixed: false, conf: "reported", note: "Rough range from a guide; agree the fare or use an app.", src: "https://www.expatfocus.com/south-africa/guide/south-africa-taxis-and-ride-hailing-services" }
  ],
  jnb: [
    { route: "OR Tambo (JNB) → Sandton", price: "About R350–600 metered", fixed: false, conf: "reported", note: "Range from a 2026 guide; apps are usually R250–450.", src: "https://airconnect.live/en/airports/johannesburg-airport-taxi-cost" }
  ],
  nbo: [
    { route: "JKIA → Nairobi CBD", price: "About KSh 1,500–3,000 (negotiated)", fixed: false, conf: "reported", note: "No official fixed fare; agree the price first and check whether the Expressway toll is included.", src: "https://www.thetraveler.org/nairobi-jomo-kenyatta-airport-taxi-guide-fares-safety/" }
  ],
  kul: [
    { route: "KLIA → KL city (KLCC/Bukit Bintang)", price: "About RM70–100 (budget coupon taxi)", fixed: true, conf: "reported", note: "Buy the coupon at the counter; premium taxis cost more and tolls may be extra.", src: "https://blog.wego.com/klia-to-kuala-lumpur-city/" }
  ],
  mnl: [
    { route: "NAIA → Makati (coupon taxi)", price: "About ₱330–440", fixed: true, conf: "reported", note: "2023 zone fares; may have risen.", src: "https://www.topgear.com.ph/features/feature-articles/naia-transport-guide-a4682-20230912-lfrm2" },
    { route: "NAIA yellow airport taxi", price: "Meter: ₱115 first 500 m, ₱4 per 300 m", fixed: false, conf: "reported", note: "Flag-down raised from ₱75 in Mar 2026 per a travel guide; not confirmed with LTFRB.", src: "https://www.taxibambino.com/single-post/taxi-philippines-a-price-and-booking-guide" }
  ],
  tpe: [
    { route: "Taoyuan (TPE) → Taipei city", price: "Meter, about NT$1,000–1,600", fixed: false, conf: "reported", note: "Highway tolls included in the upper estimate; NT$100 extra over Lunar New Year.", src: "https://sg.trip.com/guide/transport/taiwan-taxi.html" }
  ],
  osa: [
    { route: "KIX → Osaka city", price: "Meter or company fixed-fare plans; no verified price found", fixed: false, conf: "none", note: "Long trip (about 50 km) with expressway tolls; ask at the taxi counter about fixed-fare plans.", src: "https://www.kansai-airport.or.jp/access/taxi" }
  ],
  kyo: [
    { route: "KIX / Itami → Kyoto", price: "Meter; no verified fixed fare found", fixed: false, conf: "none", note: "Kyoto has no airport; shared shuttles or trains are far cheaper than a metered taxi.", src: "https://www.kansai-airport.or.jp/access/taxi" }
  ],
  sha: [
    { route: "Pudong (PVG) → People's Square", price: "Meter, about ¥180", fixed: false, conf: "official", note: "City tourism estimate, about 50 minutes; night fares about ¥210–220.", src: "https://cmp.whlyj.sh.gov.cn/CMPEN/trf_init.ac?type=3" }
  ],
  pek: [
    { route: "Capital (PEK) → city centre", price: "Meter, about ¥90–140 + ¥10 toll", fixed: false, conf: "reported", note: "Daxing (PKX) is about ¥180–250.", src: "https://airconnect.live/en/airports/beijing-airport-taxi-cost" }
  ],
  tbs: [
    { route: "TBS Airport → Centre", price: "About ₾25–40 by app", fixed: false, conf: "reported", note: "Use Bolt/Yandex Go or agree the price first.", src: "https://wander-lush.org/taxi-tbilisi/" }
  ],
  bus: [
    { route: "BUS Airport → Centre", price: "About ₾10–15 by app", fixed: false, conf: "reported", note: "Bolt/Yandex Go estimate; agree street-taxi prices first.", src: "https://vc.ru/life/2728456-taksi-v-gruzii-2026" }
  ]
});
