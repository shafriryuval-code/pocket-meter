// Batch 1 tariffs — researched 24 Nov 2026. See each entry's src and note.
CITIES.push(
  { id: "skg", name: "Thessaloniki", cc: "GR", lat: 40.6401, lon: 22.9444, r: 20, currency: "EUR", units: "km",
    flag: 1.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 4.00,
    alts: [{ label: "Tariff 2 (night)", from: 0, to: 5, days: "all", tiers: [[0, 1.25]] }],
    opt: [["Airport pickup", 4.00]],
    conf: "reported", asOf: "Greek national tariff (2022), basic rates confirmed unchanged Sept 2026",
    note: "Same national meter tariff as Athens; the €4 minimum stays. The waiting rate is from the older schedule.",
    src: "https://greekcitytimes.com/2026/09/17/airport-taxi-fares-to-rise-in-athens-and-thessaloniki/" },
  { id: "rho", name: "Rhodes", cc: "GR", lat: 36.4349, lon: 28.2176, r: 15, currency: "EUR", units: "km",
    flag: 1.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 4.00,
    alts: [{ label: "Tariff 2 (night)", from: 0, to: 5, days: "all", tiers: [[0, 1.25]] }],
    opt: [["Airport pickup", 4.00]],
    conf: "reported", asOf: "Greek national tariff, cited 2026",
    note: "Drivers often quote set prices instead of using the meter; check the fare sign at the rank. Sources give the airport surcharge as €2.85 or €4.",
    src: "https://www.taxibambino.com/single-post/taxi-rhodes-a-price-and-booking-guide" },
  { id: "her", name: "Heraklion", cc: "GR", lat: 35.3387, lon: 25.1442, r: 15, currency: "EUR", units: "km",
    flag: 1.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 4.00,
    alts: [{ label: "Tariff 2 (night)", from: 0, to: 5, days: "all", tiers: [[0, 1.25]] }],
    opt: [["Airport pickup", 4.00]],
    conf: "reported", asOf: "Greek national tariff, cited 2026",
    note: "Taxis in Crete must use the meter; the national Greek rates are assumed here. Night tariff 00:00–05:00.",
    src: "https://explorecrete.com/information/crete-taxis" },
  { id: "vce", name: "Venice", cc: "IT", lat: 45.4380, lon: 12.3190, r: 15, currency: "EUR", units: "km",
    flag: 3.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.50]], timeSec: 10, timeAmt: 30 / 360, slowKmh: 15, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no tariff found",
    note: "No current meter tariff found; these are placeholders. Enter the rates from the sticker in the cab. Road taxis only reach Piazzale Roma and Mestre; the historic centre is served by water taxis.",
    src: "" },
  { id: "flr", name: "Florence", cc: "IT", lat: 43.7696, lon: 11.2558, r: 15, currency: "EUR", units: "km",
    flag: 3.60, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.00]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 5.50,
    alts: [{ label: "Sunday / holiday", from: 6, to: 22, days: "sun", flag: 5.80 },
           { label: "Night", from: 22, to: 6, days: "all", flag: 7.30 }],
    opt: [["Each bag (max 7)", 1.10]],
    conf: "reported", asOf: "City tariff of 1 Jan 2024, cited Dec 2025",
    note: "Per-km rate is from a comparison site and rises on longer trips (about €1.99/km in the top band); waiting time is not modelled. Starting fees match the city tariff.",
    src: "https://visitflorence.com/it/muoversi-a-firenze/in-taxi.html" },
  { id: "vie", name: "Vienna", cc: "AT", lat: 48.2082, lon: 16.3738, r: 20, currency: "EUR", units: "km",
    flag: 3.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.95], [5, 0.58]], timeSec: 10, timeAmt: 34.80 / 360, slowKmh: 999, both: true, min: 0,
    alts: [{ label: "Night / Sunday", from: 23, to: 6, days: "all", flag: 4.30, tiers: [[0, 1.09], [5, 0.67]], timeAmt: 40.20 / 360 },
           { label: "Night / Sunday", from: 0, to: 24, days: "sun", flag: 4.30, tiers: [[0, 1.09], [5, 0.67]], timeAmt: 40.20 / 360 }],
    opt: [],
    conf: "reported", asOf: "Wiener Taxitarif from 2 Jun 2023",
    note: "Vienna charges distance and time together, so slow traffic costs more. Higher tariff on weekdays 23:00–06:00 and all day Sundays and holidays.",
    src: "https://www.wko.at/wien/transport-verkehr/befoerderungsgewerbe-personenkraftwagen/wiener-taxitarife-2023-korr-ansicht.pdf" },
  { id: "waw", name: "Warsaw", cc: "PL", lat: 52.2297, lon: 21.0122, r: 25, currency: "PLN", units: "km",
    flag: 10.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 5.00]], timeSec: 10, timeAmt: 50 / 360, slowKmh: 15, both: false, min: 0,
    alts: [{ label: "Tariff 2 (night)", from: 22, to: 6, days: "all", tiers: [[0, 7.50]] },
           { label: "Tariff 2 (Sunday)", from: 0, to: 24, days: "sun", tiers: [[0, 7.50]] }],
    opt: [],
    conf: "official", asOf: "City maximum fares from 22 Sep 2024",
    note: "These are city maximums; many taxis charge less. Tariff 2 also applies all day on holidays. Zones were abolished in 2024.",
    src: "https://warszawa19115.pl/-/op%C5%82aty-za-przejazd-taks%C3%B3wk%C4%85" },
  { id: "krk", name: "Krakow", cc: "PL", lat: 50.0614, lon: 19.9366, r: 20, currency: "PLN", units: "km",
    flag: 9.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 4.00]], timeSec: 10, timeAmt: 55 / 360, slowKmh: 15, both: false, min: 0,
    alts: [{ label: "Night", from: 22, to: 6, days: "all", tiers: [[0, 6.00]] },
           { label: "Sunday / holiday", from: 0, to: 24, days: "sun", tiers: [[0, 6.00]] }],
    opt: [],
    conf: "official", asOf: "City maximums (Resolution XCII/2512/22), restated 2026",
    note: "City maximums for zone 1 (inside Kraków); zone 2 outside the city allows PLN 8/km by day and 12/km at night. Check the sticker on the rear right window.",
    src: "https://krakow.pl/krakow_open_city/news/321609,245,komunikat,getting_around_krakow_by_taxi__a_guide_for_passengers.html" },
  { id: "buh", name: "Bucharest", cc: "RO", lat: 44.4268, lon: 26.1025, r: 20, currency: "RON", units: "km",
    flag: 3.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 3.50]], timeSec: 10, timeAmt: 30 / 360, slowKmh: 15, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "Cap cited 2025",
    note: "Uses the city maximum of 3.50 lei/km; many cars charge 2.29–3.50. The rate must be printed on the car door, so check it before you get in.",
    src: "https://www.rabbittranspoland.com/post/taxi-in-romania-prices-safety-taxi-uber-and-bolt" },
  { id: "sof", name: "Sofia", cc: "BG", lat: 42.6977, lon: 23.3219, r: 20, currency: "EUR", units: "km",
    flag: 1.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.75]], timeSec: 60, timeAmt: 0.11, slowKmh: 15, both: false, min: 0,
    alts: [{ label: "Night", from: 22, to: 6, days: "all", flag: 1.70, tiers: [[0, 0.85]] }],
    opt: [],
    conf: "reported", asOf: "OK Supertrans example, 2026",
    note: "City limits from 2026: €0.73–1.24/km day, €0.84–1.52/km night. Rates differ by company, so check the price card on the window; night hours are assumed.",
    src: "https://www.guidebg.com/?p=34889" },
  { id: "beg", name: "Belgrade", cc: "RS", lat: 44.8125, lon: 20.4612, r: 20, currency: "RSD", units: "km",
    flag: 320, inclKm: 0, stepKm: 0.1, tiers: [[0, 105]], timeSec: 10, timeAmt: 1800 / 360, slowKmh: 15, both: false, min: 0,
    alts: [{ label: "Tariff 2 (night)", from: 22, to: 6, days: "all", tiers: [[0, 135]] },
           { label: "Tariff 2 (Sunday)", from: 0, to: 24, days: "sun", tiers: [[0, 135]] }],
    opt: [],
    conf: "reported", asOf: "City price list from 14 Nov 2024",
    note: "Tariff 2 also applies on public holidays; tariff 3 (RSD 210/km) is for areas outside the city. No 2025–26 change found.",
    src: "https://biznis.kurir.rs/info-biz/4070596/nove-cene-taksija-u-beogradu" },
  { id: "zag", name: "Zagreb", cc: "HR", lat: 45.8150, lon: 15.9819, r: 20, currency: "EUR", units: "km",
    flag: 2.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.00]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no city tariff (prices are set by each company)",
    note: "No legal price cap; each company sets its own price, shown on the car door. Enter the rates from the door sticker. Some cars have shown €85 for 5 km, so check before you get in.",
    src: "https://www.croatiaweek.com/zagreb-taxi-drivers-charging-up-to-85-euros-for-5km-journeys/" },
  { id: "tia", name: "Tirana", cc: "AL", lat: 41.3275, lon: 19.8187, r: 15, currency: "ALL", units: "km",
    flag: 300, inclKm: 1.5, stepKm: 0.1, tiers: [[0, 120], [6.5, 95], [16.5, 80]], timeSec: 60, timeAmt: 25, slowKmh: 15, both: false, min: 0,
    alts: [{ label: "Night start", from: 22, to: 7, days: "all", flag: 350 }],
    opt: [],
    conf: "reported", asOf: "Major operators, Jul 2025",
    note: "No official city tariff found; rates are from the main companies. Make sure the meter is on, or agree the price in lek first.",
    src: "https://www.voxnews.al/english/biznes/tirana-ne-listen-e-qyteteve-me-densitet-te-larte-taksish-ia-kalon-edhe-be-i96674" },
  { id: "ayt", name: "Antalya", cc: "TR", lat: 36.8969, lon: 30.7133, r: 25, currency: "TRY", units: "km",
    flag: 50, inclKm: 0, stepKm: 0.1, tiers: [[0, 50]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 200,
    alts: [],
    opt: [],
    conf: "reported", asOf: "City-centre tariff, 2026",
    note: "Minimum fare (short-distance) ₺200. Waiting time is not modelled. Complain about 'seasonal prices' by photographing the tariff plate.",
    src: "https://www.eleman.net/is-rehberi/guncel/antalya-da-ulasim-ucretlerine-zam-h23647" },
  { id: "auh", name: "Abu Dhabi", cc: "AE", lat: 24.4539, lon: 54.3773, r: 35, currency: "AED", units: "km",
    flag: 5.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.82]], timeSec: 60, timeAmt: 0.50, slowKmh: 10, both: false, min: 12,
    alts: [{ label: "Night", from: 22, to: 6, days: "all", flag: 5.50 }],
    opt: [["Booking fee (day)", 4.00], ["Booking fee (night)", 5.00]],
    conf: "official", asOf: "Abu Dhabi Mobility, current",
    note: "Silver taxi tariff. Waiting is AED 0.50 per minute; the speed it starts at is not stated.",
    src: "https://admobility.gov.ae/en/taxi-fares" },
  { id: "muc", name: "Munich", cc: "DE", lat: 48.1374, lon: 11.5755, r: 25, currency: "EUR", units: "km",
    flag: 5.90, inclKm: 0.07407, stepKm: 0.07407, tiers: [[0, 2.70]], timeSec: 60, timeAmt: 0.65, slowKmh: 15, both: false, min: 5.90,
    alts: [],
    opt: [],
    conf: "official", asOf: "City ordinance from 1 Jan 2025",
    note: "€0.20 every 74.07 m (€2.70/km); waiting €0.65 per minute. A fixed price is only possible if you book ahead by phone or app.",
    src: "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/410/version7/0.html" },
  { id: "nce", name: "Nice", cc: "FR", lat: 43.7102, lon: 7.2620, r: 15, currency: "EUR", units: "km",
    flag: 4.48, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.30]], timeSec: 10, timeAmt: 42.15 / 360, slowKmh: 15, both: false, min: 8.00,
    alts: [],
    opt: [["Booking", 4.00]],
    conf: "official", asOf: "French national caps 2026",
    note: "These are the national maximum rates; night and Sunday tariffs are higher, so check the tariff letter on the meter. No surcharge is allowed for pickup at stations, ports or the airport.",
    src: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34349" },
  { id: "del", name: "Delhi", cc: "IN", lat: 28.6139, lon: 77.2090, r: 35, currency: "INR", units: "km",
    flag: 40, inclKm: 1, stepKm: 0.1, tiers: [[0, 17]], timeSec: 60, timeAmt: 1, slowKmh: 5, both: false, min: 40,
    alts: [{ label: "Night", from: 23, to: 5, days: "all", mult: 1.25 }],
    opt: [["Luggage", 15]],
    conf: "reported", asOf: "Delhi govt fare notification, Jan 2023",
    note: "Non-AC black-and-yellow taxi rate; AC taxis are ₹20/km. Waiting is ₹1 per minute after the first 15 minutes. Many drivers won't use the meter, so most people use apps or prepaid booths.",
    src: "https://theprint.in/india/delhi-government-raises-auto-taxi-fares-rs-11-per-km-for-autos-rs-20-for-ac-taxis-beyond-initial-charges/1309382" },
  { id: "han", name: "Hanoi", cc: "VN", lat: 21.0285, lon: 105.8542, r: 25, currency: "VND", units: "km",
    flag: 12000, inclKm: 0, stepKm: 0.1, tiers: [[0, 15000]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "Typical company rates, 2025",
    note: "Each company sets its own rates (Mai Linh about ₫11,000–12,000 start and ₫14,000–16,000/km). Use well-known companies or apps and watch for fake look-alike taxis.",
    src: "https://www.vietnamtourism.com/en/taxis-in-vietnam-mai-linh-vinasun-xanh-sm-and-how-to-spot-a-fake-taxi" },
  { id: "sgn", name: "Ho Chi Minh City", cc: "VN", lat: 10.7769, lon: 106.7009, r: 25, currency: "VND", units: "km",
    flag: 11000, inclKm: 0.5, stepKm: 0.1, tiers: [[0, 16400], [25, 13500]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "Vinasun 4-seat rates, 2025",
    note: "Vinasun 4-seat rates incl. VAT; Mai Linh is similar and 7-seat cars cost more. Waiting time is not modelled. Use Vinasun or Mai Linh, or an app.",
    src: "https://www.greensm.com/vn-vi/news/taxi-vinh-cuu" }
);

Object.assign(AIRPORTS, {
  skg: [
    { route: "Makedonia Airport ↔ city centre", price: "€28 · night €38", fixed: true, conf: "reported", note: "Raised from €25/€35 by the Sept 2026 ministry decision. Night is 00:00–05:00.", src: "https://greekcitytimes.com/2026/09/17/airport-taxi-fares-to-rise-in-athens-and-thessaloniki/" }
  ],
  rho: [
    { route: "Diagoras Airport ↔ Rhodes Town", price: "About €27–29", fixed: true, conf: "reported", note: "Set price shown on the sign at the rank; expect more at night and in peak summer. Lindos is about €74.", src: "https://www.taxibambino.com/single-post/taxi-rhodes-a-price-and-booking-guide" }
  ],
  her: [
    { route: "Heraklion Airport ↔ city centre", price: "About €20–25", fixed: false, conf: "reported", note: "Only about 5 km. A fare list is posted in the arrivals hall; make sure the meter runs or agree the price first.", src: "https://www.welcomepickups.com/crete/airport-taxi/" }
  ],
  vce: [
    { route: "Marco Polo Airport ↔ Piazzale Roma (road taxi)", price: "About €40–45", fixed: true, conf: "reported", note: "Sources disagree on whether this is a set fare; confirm with the driver. Mestre is metered.", src: "https://europeforvisitors.com/venice/articles/venice-taxis.htm" },
    { route: "Marco Polo Airport ↔ historic centre (water taxi)", price: "About €120–160+ per boat", fixed: true, conf: "reported", note: "Price per boat, not per person; more for San Marco, night or extra luggage. Agree the price at the pier.", src: "https://www.invenicetoday.com/servizi/taxi/taxi-acqueo-Aeroporto-Venezia.htm" }
  ],
  flr: [
    { route: "Peretola Airport ↔ city centre", price: "€28 · Sun/holiday €30 · night €32", fixed: true, conf: "reported", note: "Fixed fare to the centre; bags extra (about €1 each). The T2 tram is a cheap alternative.", src: "https://www.sicurauto.it/news/attualita-e-curiosita/taxi-firenze-aeroporto-tariffe-e-numeri-da-chiamare/" }
  ],
  vie: [
    { route: "Vienna Airport ↔ city (pre-booked)", price: "About €37–42", fixed: true, conf: "reported", note: "Fixed prices only when booked ahead with a taxi company. The airport is outside Vienna, so the city meter tariff does not apply there.", src: "https://www.wien.info/en/travel-info/arrival-departure/airport-to-centre/taxi-360908" }
  ],
  waw: [
    { route: "Chopin Airport ↔ city centre", price: "Meter, max zł 10 + zł 5/km", fixed: false, conf: "reported", note: "No fixed fare; city maximum rates apply. Use the official rank, not drivers who approach you inside.", src: "https://warszawa19115.pl/-/op%C5%82aty-za-przejazd-taks%C3%B3wk%C4%85" }
  ],
  krk: [
    { route: "Kraków Airport ↔ city centre", price: "Meter", fixed: false, conf: "reported", note: "Use the airport's official taxi partner. The airport is outside the city, so zone 2 rates can apply.", src: "https://krakowairport.pl/en/passenger/transport-en/directions/from-to-krakow-airport/krakow-airport-taxi-service-en" }
  ],
  buh: [
    { route: "Otopeni Airport ↔ city centre", price: "Meter, lei 2.29–3.50/km (about lei 50–80)", fixed: false, conf: "official", note: "Order from the touch-screen terminals in arrivals and check the rate on the door. The lei 50–80 total is a guide estimate.", src: "https://bucharestairports.ro/en/access/taxi" }
  ],
  sof: [
    { route: "Sofia Airport ↔ city centre", price: "Meter, about €9–12", fixed: false, conf: "reported", note: "Order at the OK Supertrans desk in arrivals. Ignore drivers who lead you to cars in the car park.", src: "https://www.inyourpocket.com/sofia/how-to-spot-a-legitimate-taxi-in-sofia_74324f" }
  ],
  beg: [
    { route: "Nikola Tesla Airport ↔ city (zone voucher)", price: "Fixed by zone, about RSD 2,300–3,000", fixed: true, conf: "reported", note: "Get a voucher with the zone price from the e-kiosk before the rank and pay only that amount.", src: "https://beg.aero/eng/practical-informations/taxi-service" }
  ],
  zag: [
    { route: "Zagreb Airport ↔ city centre", price: "Meter, about €33 · night €40", fixed: false, conf: "reported", note: "No fixed fare. Check the maximum price shown on the door before you get in.", src: "https://gobytaxi.com/europe/croatia/zagreb-airport" }
  ],
  tia: [
    { route: "Tirana Airport ↔ city centre", price: "About L 2,200–2,500", fixed: true, conf: "reported", note: "Agree the price in lek before you go; drivers often ask more at night. The Rinas Express bus is about L 400.", src: "https://appsavvytraveller.com/tirana-airport-transfers/" }
  ],
  ayt: [
    { route: "Antalya Airport ↔ city centre", price: "Meter, about ₺600–900", fixed: false, conf: "reported", note: "No fixed fare; about 13 km on the meter. Insist on the meter rather than a quoted price.", src: "https://www.hemenhesap.com/hesap/taksi/antalya" }
  ],
  auh: [
    { route: "Zayed Airport ↔ city", price: "Meter, AED 20 start + AED 1.82/km", fixed: false, conf: "official", note: "Airport taxis have a higher AED 20 flag fall; the rest of the meter is the normal tariff.", src: "https://admobility.gov.ae/en/taxi-fares" }
  ],
  muc: [
    { route: "Munich Airport ↔ Hauptbahnhof zone", price: "€106", fixed: true, conf: "official", note: "Fixed price for direct trips between the airport and the main station zone; Messe is €94. Other city addresses go by the meter (about €100+).", src: "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/410/version7/0.html" }
  ],
  nce: [
    { route: "Nice Airport ↔ Nice centre", price: "€32", fixed: true, conf: "official", note: "Daytime fixed fare (2025). Cannes €85, Monaco €95.", src: "https://www.nice.aeroport.fr/acces/taxis" }
  ],
  del: [
    { route: "IGI Airport ↔ Connaught Place (prepaid)", price: "About ₹450–550", fixed: true, conf: "reported", note: "Pay at the official prepaid booth inside the terminal; touts ask ₹1,500+. The Airport Express metro is ₹64.", src: "https://www.airtraveler.club/intel/delhi-airport-taxi-scam-prepaid-uber-avoid/" }
  ],
  han: [
    { route: "Noi Bai Airport ↔ Old Quarter", price: "About ₫250,000–400,000", fixed: false, conf: "reported", note: "About 28 km. Ask the company desk for its flat airport price or use the meter; apps offer fixed fares.", src: "https://vinpearl.com/en/taxi-from-hanoi-airport-to-city" }
  ],
  sgn: [
    { route: "Tan Son Nhat Airport ↔ District 1", price: "Meter, about ₫170,000–230,000", fixed: false, conf: "reported", note: "Use Vinasun or Mai Linh from the official rank; a small airport entry fee may be added.", src: "https://www.taxibambino.com/single-post/taxi-vietnam-a-price-and-booking-guide" }
  ]
});
