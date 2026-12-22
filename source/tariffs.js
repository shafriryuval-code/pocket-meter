// Pocket Meter tariff table. Researched November 2026.
// conf: "official" = taken from the city or regulator's own published tariff;
//       "reported" = from news or secondary sources, or partly estimated. Check the sticker in the cab.
// Distance: flag covers inclKm; after that every stepKm adds perKm*stepKm, where perKm comes from
// tiers [[fromKm, perKm], ...] (fromKm counts the whole ride). Time: every timeSec while slower than
// slowKmh adds timeAmt. both=true charges distance while slow as well (slowKmh 999 = time always runs).
// alts: time-of-day tariffs picked when the ride starts: {label, from, to, days:"all"|"weekday"|"weekend"|"sat"|"sun", mult | flag/tiers/timeAmt}.
// nationwide: true = the tariff also applies anywhere else in that country (cc).
var MI = 1.609344;
var CITIES = [
  { id: "nyc", name: "New York City", cc: "US", lat: 40.7128, lon: -74.006, r: 35, currency: "USD", units: "mi",
    flag: 3.00, inclKm: 0, stepKm: MI / 5, tiers: [[0, 0.70 / (MI / 5)]], timeSec: 60, timeAmt: 0.70, slowKmh: 19.31, both: false, min: 0,
    auto: [["Improvement surcharge", 1.00], ["MTA state surcharge", 0.50]],
    opt: [["Congestion surcharge, south of 96th St", 2.50], ["Congestion Relief Zone toll", 0.75], ["Night, 8pm–6am", 1.00], ["Weekday rush, 4–8pm", 2.50]],
    conf: "official", asOf: "2025", src: "https://www.nyc.gov/site/tlc/passengers/taxi-fare.page" },
  { id: "chi", name: "Chicago", cc: "US", lat: 41.8781, lon: -87.6298, r: 35, currency: "USD", units: "mi",
    flag: 3.25, inclKm: 0, stepKm: MI / 9, tiers: [[0, 2.25 / MI]], timeSec: 36, timeAmt: 0.20, slowKmh: 999, both: true, min: 0,
    opt: [["Each extra passenger", 1.00]],
    conf: "official", asOf: "2020 city placard", note: "A per-mile increase has been proposed. Check the placard in the cab.",
    src: "https://www.chicago.gov/content/dam/city/depts/bacp/publicvehicleinfo/Chicabs/chicagotaxiplacard20200629.pdf" },
  { id: "sf", name: "San Francisco", cc: "US", lat: 37.7749, lon: -122.4194, r: 15, currency: "USD", units: "mi",
    flag: 4.15, inclKm: MI / 5, stepKm: MI / 5, tiers: [[0, 0.65 / (MI / 5)]], timeSec: 60, timeAmt: 0.65, slowKmh: 19.31, both: false, min: 0,
    opt: [["SFO pickup fee", 6.00]],
    conf: "official", asOf: "Nov 2022, still listed Jan 2026", src: "https://www.sfmta.com/blog/taximeter-rate-increase" },
  { id: "tor", name: "Toronto", cc: "CA", lat: 43.6532, lon: -79.3832, r: 35, currency: "CAD", units: "km",
    flag: 4.25, inclKm: 0.143, stepKm: 0.143, tiers: [[0, 1.75]], timeSec: 29, timeAmt: 0.25, slowKmh: 15, both: false, min: 0,
    conf: "reported", asOf: "2025", src: "https://www.toronto.ca/services-payments/permits-licences-bylaws/taxis-and-limousines/" },
  { id: "lon", name: "London", cc: "GB", lat: 51.5074, lon: -0.1278, r: 30, currency: "GBP", units: "mi",
    flag: 4.40, inclKm: 0.2, stepKm: 0.08, tiers: [[0, 4.10 / MI]], timeSec: 25, timeAmt: 0.20, slowKmh: 16.7, both: false, min: 4.40,
    alts: [
      { label: "Tariff 3 (night)", from: 22, to: 5, days: "all", tiers: [[0, 5.25 / MI]] },
      { label: "Tariff 2 (evening)", from: 20, to: 22, days: "weekday", tiers: [[0, 4.95 / MI]] },
      { label: "Tariff 2 (weekend)", from: 5, to: 22, days: "weekend", tiers: [[0, 4.95 / MI]] }
    ],
    conf: "reported", asOf: "Apr 2026", note: "Per-mile rates are reported, not confirmed by TfL. The time rate is estimated.",
    src: "https://tfl.gov.uk/taxifares" },
  { id: "par", name: "Paris", cc: "FR", lat: 48.8566, lon: 2.3522, r: 25, currency: "EUR", units: "km",
    flag: 4.48, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.30]], timeSec: 10, timeAmt: 42.15 / 360, slowKmh: 30, both: false, min: 8.00,
    opt: [["Immediate booking", 4.00]],
    conf: "official", asOf: "2026 maximums (tarif A)", note: "Rush hour, nights and suburbs use higher B/C rates. Airport trips are fixed fares.",
    src: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22127?lang=en" },
  { id: "ber", name: "Berlin", cc: "DE", lat: 52.52, lon: 13.405, r: 30, currency: "EUR", units: "km",
    flag: 4.30, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.80], [3, 2.60], [7, 2.10]], timeSec: 10, timeAmt: 39 / 360, slowKmh: 15, both: false, min: 0,
    conf: "official", asOf: "2022 tariff, current", src: "https://www.berlin.de/tourismus/infos/1756978-1721039-taxi-phone-numbers-fares-rules.html" },
  { id: "mad", name: "Madrid", cc: "ES", lat: 40.4168, lon: -3.7038, r: 30, currency: "EUR", units: "km",
    flag: 2.55, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.40]], timeSec: 10, timeAmt: 27 / 360, slowKmh: 20, both: false, min: 0,
    alts: [
      { label: "Tarifa 2", from: 0, to: 24, days: "weekend", flag: 3.20, tiers: [[0, 1.60]], timeAmt: 29 / 360 },
      { label: "Tarifa 2", from: 21, to: 7, days: "all", flag: 3.20, tiers: [[0, 1.60]], timeAmt: 29 / 360 }
    ],
    conf: "reported", asOf: "Jan 2026", note: "Airport to inside the M-30 is a fixed fare.",
    src: "https://www.comunidad.madrid/servicios/consumo/taxi" },
  { id: "bcn", name: "Barcelona", cc: "ES", lat: 41.3874, lon: 2.1686, r: 20, currency: "EUR", units: "km",
    flag: 2.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.35]], timeSec: 10, timeAmt: 27.75 / 360, slowKmh: 20, both: false, min: 0,
    alts: [
      { label: "T-2", from: 0, to: 24, days: "weekend", tiers: [[0, 1.66]] },
      { label: "T-2", from: 20, to: 8, days: "all", tiers: [[0, 1.66]] }
    ],
    conf: "reported", asOf: "Jan 2026", src: "https://taxi.amb.cat/en/usuaris/tarifes-del-taxi" },
  { id: "rom", name: "Rome", cc: "IT", lat: 41.9028, lon: 12.4964, r: 30, currency: "EUR", units: "km",
    flag: 3.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.10], [7.3, 1.30], [15.7, 1.60]], timeSec: 10, timeAmt: 27 / 360, slowKmh: 20, both: false, min: 9.00,
    alts: [
      { label: "Night start", from: 22, to: 6, days: "all", flag: 6.50 },
      { label: "Holiday start", from: 6, to: 22, days: "weekend", flag: 4.50 }
    ],
    conf: "reported", asOf: "Aug 2024", note: "Rome city to Fiumicino or Ciampino is a fixed fare.",
    src: "https://romamobilita.it/node/21275" },
  { id: "ams", name: "Amsterdam", cc: "NL", lat: 52.3676, lon: 4.9041, r: 20, currency: "EUR", units: "km",
    flag: 3.36, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.47]], timeSec: 60, timeAmt: 0.41, slowKmh: 999, both: true, min: 0,
    conf: "reported", asOf: "Jan 2025", note: "Dutch taxis charge per km and per minute for the whole ride.",
    src: "https://www.iamsterdam.com/en/travel-stay/getting-around/taxis-in-amsterdam" },
  { id: "ist", name: "Istanbul", cc: "TR", lat: 41.0082, lon: 28.9784, r: 50, currency: "TRY", units: "km",
    flag: 71.94, inclKm: 0, stepKm: 0.1, tiers: [[0, 47.92]], timeSec: 10, timeAmt: 598.90 / 360, slowKmh: 15, both: false, min: 210,
    conf: "reported", asOf: "Jul 2026, yellow taxi", note: "The minimum fare shown is the pre-July 2026 figure.",
    src: "https://www.haberturk.com/bilgi/foto/zamli-taksi-ucretleri-2026-yeni-taksi-acilis-ucreti-ve-kisa-mesafe-indi-bindi-ne-kadar-oldu-3899248" },
  { id: "dxb", name: "Dubai", cc: "AE", lat: 25.2048, lon: 55.2708, r: 40, currency: "AED", units: "km",
    flag: 5.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.20]], timeSec: 60, timeAmt: 0.50, slowKmh: 10, both: false, min: 12,
    alts: [{ label: "Night", from: 22, to: 6, days: "all", flag: 5.50 }],
    opt: [["Airport start (on top of flag)", 15.00]],
    conf: "reported", asOf: "Nov 2025", note: "The per-km rate follows fuel prices and changes monthly.",
    src: "https://www.rta.ae/wps/portal/rta/ae/home/promotion/taxi-fare" },
  { id: "sin", name: "Singapore", cc: "SG", lat: 1.3521, lon: 103.8198, r: 30, currency: "SGD", units: "km",
    flag: 4.60, inclKm: 1, stepKm: 0.4, tiers: [[0, 0.27 / 0.4], [10, 0.27 / 0.35]], timeSec: 45, timeAmt: 0.27, slowKmh: 13, both: false, min: 0,
    opt: [["City area surcharge", 3.00]],
    note: "Peak-hour and late-night surcharges (a percentage) are not included.",
    conf: "official", asOf: "Jan 2025, ComfortDelGro standard",
    src: "https://www.cdgtaxi.com.sg/fares/" },
  { id: "hkg", name: "Hong Kong", cc: "HK", lat: 22.3193, lon: 114.1694, r: 30, currency: "HKD", units: "km",
    flag: 29, inclKm: 2, stepKm: 0.2, tiers: [[0, 2.1 / 0.2], [9, 1.4 / 0.2]], timeSec: 60, timeAmt: 2.1, slowKmh: 12, both: false, min: 0,
    opt: [["Each item of luggage", 6.00], ["Cross-Harbour Tunnel", 25.00]],
    conf: "official", asOf: "Jul 2024, urban (red) taxi", src: "https://www.td.gov.hk/en/transport_in_hong_kong/public_transport/taxi/taxi_fare_of_hong_kong/" },
  { id: "tyo", name: "Tokyo", cc: "JP", lat: 35.6762, lon: 139.6503, r: 25, currency: "JPY", units: "km",
    flag: 500, inclKm: 1.0, stepKm: 0.232, tiers: [[0, 100 / 0.232]], timeSec: 85, timeAmt: 100, slowKmh: 10, both: false, min: 0,
    alts: [{ label: "Late night +20%", from: 22, to: 5, days: "all", mult: 1.2 }],
    conf: "official", asOf: "Apr 2026, 23 wards", src: "https://taxi-tokyo.or.jp/assets/pdf/qa/qa2026.pdf" },
  { id: "sel", name: "Seoul", cc: "KR", lat: 37.5665, lon: 126.978, r: 30, currency: "KRW", units: "km",
    flag: 4800, inclKm: 1.6, stepKm: 0.131, tiers: [[0, 100 / 0.131]], timeSec: 30, timeAmt: 100, slowKmh: 15.72, both: false, min: 0,
    alts: [
      { label: "Late night +40%", from: 23, to: 2, days: "all", mult: 1.4 },
      { label: "Late night +20%", from: 22, to: 4, days: "all", mult: 1.2 }
    ],
    conf: "reported", asOf: "Feb 2023 tariff, current", note: "Regular (orange/white) taxi. The time rate is reported.",
    src: "https://www.koreaherald.com/article/10915844" },
  { id: "tlv", name: "Tel Aviv", cc: "IL", nationwide: true, lat: 32.0853, lon: 34.7818, r: 25, currency: "ILS", units: "km",
    flag: 12.46, inclKm: 0, stepKm: 0.1, tiers: [[0, 3.70]], timeSec: 10, timeAmt: 90.40 / 360, slowKmh: 15, both: false, min: 0,
    alts: [
      { label: "Tariff 2 (night) +25%", from: 21, to: 5.5, days: "all", mult: 1.25 },
      { label: "Tariff 2 (Shabbat) +25%", from: 0, to: 24, days: "sat", mult: 1.25 }
    ],
    opt: [["Phone or app booking", 5.78], ["Ben Gurion pickup", 5.00], ["Each suitcase", 4.00]],
    conf: "reported", asOf: "Apr 2026", note: "Israel uses one national tariff, so this applies across the country. Per-km and waiting rates come from fare guides, not the ministry. Shabbat rates are approximate (Friday afternoon is not covered).",
    src: "https://trempiyada.co.il/%D7%9E%D7%93%D7%A8%D7%99%D7%9A-%D7%AA%D7%A2%D7%A8%D7%99%D7%A4%D7%99-%D7%9E%D7%95%D7%A0%D7%99%D7%95%D7%AA/" },
  { id: "nap", name: "Naples", cc: "IT", lat: 40.8518, lon: 14.2681, r: 20, currency: "EUR", units: "km",
    flag: 4.00, inclKm: 0, stepKm: 0.042, tiers: [[0, 0.05 / 0.042]], timeSec: 7, timeAmt: 0.05, slowKmh: 21.6, both: false, min: 5.00,
    alts: [
      { label: "Night start", from: 22, to: 6, days: "all", flag: 7.50 },
      { label: "Sunday start", from: 6, to: 22, days: "sun", flag: 7.50 }
    ],
    conf: "reported", asOf: "Sep 2024 tariff (Delibera 258/2024)", note: "Many routes have a fixed price (tariffa predeterminata). Ask for it before the ride starts; the meter then shows F0.00.",
    src: "https://www.infoturismonapoli.it/taxi/" },
  { id: "ath", name: "Athens", cc: "GR", lat: 37.9838, lon: 23.7275, r: 30, currency: "EUR", units: "km",
    flag: 1.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 4.00,
    alts: [{ label: "Tariff 2 (night)", from: 0, to: 5, days: "all", tiers: [[0, 1.25]] }],
    opt: [["Airport pickup", 4.00], ["Each bag over 10 kg", 0.39]],
    conf: "reported", asOf: "2022 tariff, still cited 2026", note: "The waiting rate is from the older schedule.",
    src: "https://www.athenstourism.org/athens-taxi-prices-uber-ride-sharing/" },
  { id: "bud", name: "Budapest", cc: "HU", nationwide: true, lat: 47.4979, lon: 19.0402, r: 25, currency: "HUF", units: "km",
    flag: 1300, inclKm: 0, stepKm: 0.1, tiers: [[0, 521]], timeSec: 60, timeAmt: 130, slowKmh: 15, both: false, min: 0,
    opt: [["Airport fee", 800]],
    conf: "reported", asOf: "Aug 2026, regulated Budapest tariff", note: "Budapest has one regulated tariff for all licensed taxis.",
    src: "https://xpatloop.com/channels/2026/07/budapest-taxi-fares-to-rise-from-saturday.html" },
  { id: "prg", name: "Prague", cc: "CZ", lat: 50.0755, lon: 14.4378, r: 25, currency: "CZK", units: "km",
    flag: 70, inclKm: 0, stepKm: 0.1, tiers: [[0, 42]], timeSec: 60, timeAmt: 7, slowKmh: 15, both: false, min: 0,
    conf: "reported", asOf: "Oct 2026 maximum fares", note: "These are the legal maximums (caps restored 21 Oct 2026). The starting fee is reported, not confirmed.",
    src: "https://www.expats.cz/czech-news/article/prague-restores-taxi-fare-caps-after-complaints-about-high-prices" },
  { id: "lca", name: "Larnaca", cc: "CY", nationwide: true, lat: 34.9003, lon: 33.6232, r: 25, currency: "EUR", units: "km",
    flag: 3.42, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.73]], timeSec: 10, timeAmt: 13.66 / 360, slowKmh: 15, both: false, min: 0,
    alts: [{ label: "Tariff 2 (night)", from: 20.5, to: 6, days: "all", flag: 4.36, tiers: [[0, 0.85]], timeAmt: 15.71 / 360 }],
    opt: [["Each suitcase", 1.20], ["Public holiday", 1.96]],
    conf: "reported", asOf: "official tariff sheet, undated", note: "Cyprus uses one urban tariff nationwide, so this also covers Limassol, Paphos and Ayia Napa. The sheet may be out of date.",
    src: "https://www.visitcyprus.com/files/PracticalInfo/transportation/guide_taxi_service_cyprus_6120115_EN.pdf" },
  { id: "lis", name: "Lisbon", cc: "PT", lat: 38.7223, lon: -9.1393, r: 20, currency: "EUR", units: "km",
    flag: 3.25, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.47]], timeSec: 10, timeAmt: 14.85 / 360, slowKmh: 15, both: false, min: 3.25,
    alts: [{ label: "Night +20%", from: 21, to: 6, days: "all", mult: 1.2 }],
    conf: "reported", asOf: "2026 guides", note: "Meter rates are from travel guides, not the city.",
    src: "https://www.portugalresident.com/lisbon-airport-introduces-fixed-taxi-fares-to-protect-tourists/" },
  { id: "mil", name: "Milan", cc: "IT", lat: 45.4642, lon: 9.19, r: 25, currency: "EUR", units: "km",
    flag: 3.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.20]], timeSec: 10, timeAmt: 30 / 360, slowKmh: 20, both: false, min: 0,
    conf: "none", asOf: "", note: "Meter rates not verified yet. Enter the rates from the sticker in the cab. The airport fixed fares below are official.",
    src: "" },
  { id: "hkt", name: "Phuket", cc: "TH", lat: 7.8804, lon: 98.3923, r: 35, currency: "THB", units: "km",
    flag: 50, inclKm: 0, stepKm: 0.1, tiers: [[0, 35]], timeSec: 60, timeAmt: 3, slowKmh: 6, both: false, min: 0,
    conf: "none", asOf: "", note: "Phuket taxis rarely use the meter. Agree the price before you get in, or use Bolt or Grab. Rates shown are rough estimates.",
    src: "https://www.thetraveler.org/phuket-airport-taxi-guide-2026-fares-counters-driver-warnings/" },
  { id: "bkk", name: "Bangkok", cc: "TH", lat: 13.7563, lon: 100.5018, r: 40, currency: "THB", units: "km",
    flag: 40, inclKm: 1, stepKm: 0.1, tiers: [[0, 6.5], [10, 7], [20, 8], [40, 8.5], [60, 9], [80, 10.5]], timeSec: 60, timeAmt: 3, slowKmh: 6, both: false, min: 0,
    opt: [["Airport queue fee", 50], ["Expressway toll", 50]],
    conf: "official", asOf: "Jan 2023", src: "https://www.thailand.go.th/issue-focus-detail/001_08_001?hl=en" }
];

var COUNTRY_CURRENCY = { US:"USD", GB:"GBP", JP:"JPY", HK:"HKD", TH:"THB", IN:"INR", CA:"CAD", AU:"AUD", NZ:"NZD", SG:"SGD", CH:"CHF", MX:"MXN", BR:"BRL", ZA:"ZAR", AE:"AED", KR:"KRW", CN:"CNY", TW:"TWD", SE:"SEK", NO:"NOK", DK:"DKK", PL:"PLN", TR:"TRY", IL:"ILS", ID:"IDR", PH:"PHP", MY:"MYR", VN:"VND", AR:"ARS", CL:"CLP", CO:"COP", PE:"PEN", EG:"EGP", NG:"NGN", KE:"KES", SA:"SAR", QA:"QAR", CZ:"CZK", HU:"HUF", RO:"RON", MA:"MAD", PK:"PKR", BD:"BDT", LK:"LKR", IS:"ISK", UA:"UAH", RU:"RUB", GE:"GEL" };
var EURO = "AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK".split(" ");
function currencyFor(cc) { cc = (cc || "").toUpperCase(); return EURO.indexOf(cc) >= 0 ? "EUR" : (COUNTRY_CURRENCY[cc] || null); }

// Airport fares. Researched Nov 2026.
// fixed: true = a set price by law or official tariff; false = metered (price is a typical range or extra fee).
// conf: "official" = from the city, regulator or airport operator; "reported" = secondary sources, check before relying on it.
var AIRPORTS = {
  nap: [
    { route: "Capodichino ↔ Napoli Centrale / centre", price: "Fixed, about €21", fixed: true, conf: "reported", note: "Ask for the tariffa predeterminata before you start. About €24 to Molo Beverello. Sources disagree, so confirm with the driver.", src: "https://www.sicurauto.it/news/taxi-napoli-aeroporto-numero-e-tariffe/" }
  ],
  ath: [
    { route: "Athens Airport ↔ city centre", price: "€50 · night €65", fixed: true, conf: "reported", note: "Raised Sept 2026 (Ministry decision 147620/2026). Night is 00:00–05:00. Piraeus port is metered.", src: "https://greekreporter.com/2026/09/17/athens-thessaloniki-higher-airport-taxi-fares/" }
  ],
  bud: [
    { route: "Liszt Ferenc Airport ↔ anywhere", price: "Meter, starts HUF 2,100", fixed: false, conf: "reported", note: "No fixed fare. Regulated meter: HUF 1,300 base plus HUF 800 airport fee, then HUF 521 per km.", src: "https://xpatloop.com/channels/2026/07/budapest-taxi-fares-to-rise-from-saturday.html" }
  ],
  prg: [
    { route: "Václav Havel Airport ↔ city", price: "Meter, max CZK 42/km", fixed: false, conf: "reported", note: "No fixed fare. Use the airport's official taxi partners.", src: "https://www.prg.aero/en/unofficial-taxi-services" }
  ],
  lca: [
    { route: "Larnaca Airport ↔ Larnaca centre", price: "Meter", fixed: false, conf: "reported", note: "No fixed fare. The official sheet's example is about €9.60 by day for 8.5 km.", src: "https://www.visitcyprus.com/files/PracticalInfo/transportation/guide_taxi_service_cyprus_6120115_EN.pdf" }
  ],
  lis: [
    { route: "Airport → Zone 1 (central Lisbon)", price: "€16 · night €20", fixed: true, conf: "reported", note: "Airport-rank fixed fares since 15 Oct 2026, luggage included. Some operators may not join; sources give €19–20 at night.", src: "https://www.portugalresident.com/taxis-at-lisbon-airport-with-fixed-fare-from-october-15/" },
    { route: "Airport → Zone 2", price: "€19 · night €23", fixed: true, conf: "reported", note: "Same airport-rank fixed-fare scheme.", src: "https://www.portugalresident.com/taxis-at-lisbon-airport-with-fixed-fare-from-october-15/" }
  ],
  mil: [
    { route: "Malpensa ↔ Milan (any address)", price: "€114", fixed: true, conf: "official", note: "Regione Lombardia fixed fare since July 2024. Linate ↔ Milan is metered.", src: "https://www.regione.lombardia.it/infrastrutture-trasporti-e-mobilita/taxi-collegamenti-aeroportuali-e-noleggio/servizio-e-tariffe-taxi-nel-bacino-aeroportuale" },
    { route: "Orio al Serio (Bergamo) ↔ Milan", price: "€128", fixed: true, conf: "official", note: "Regione Lombardia fixed fare since July 2024.", src: "https://www.regione.lombardia.it/infrastrutture-trasporti-e-mobilita/taxi-collegamenti-aeroportuali-e-noleggio/servizio-e-tariffe-taxi-nel-bacino-aeroportuale" }
  ],
  hkt: [
    { route: "Phuket Airport → Patong", price: "฿700–800", fixed: true, conf: "reported", note: "Posted at the official taxi counter in arrivals. Bolt is often cheaper, about ฿550.", src: "https://www.thetraveler.org/phuket-airport-taxi-guide-2026-fares-counters-driver-warnings/" }
  ],
  nyc: [
    { route: "JFK ↔ Manhattan", price: "$70", fixed: true, conf: "official", note: "Plus tolls, tip and the usual surcharges (rush hour, night, congestion).", src: "https://www.nyc.gov/site/tlc/passengers/taxi-fare.page" },
    { route: "LaGuardia ↔ anywhere", price: "Meter + $5", fixed: false, conf: "official", note: "No fixed fare. Metered, plus a $5 airport surcharge.", src: "https://www.nyc.gov/site/tlc/passengers/taxi-fare.page" }
  ],
  par: [
    { route: "CDG ↔ Paris right bank", price: "€56", fixed: true, conf: "official", note: "Same price day and night. A booked taxi may add €4 (immediate) or €7 (in advance).", src: "https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr&profil=tout" },
    { route: "CDG ↔ Paris left bank", price: "€65", fixed: true, conf: "official", note: "Same price day and night.", src: "https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr&profil=tout" },
    { route: "Orly ↔ Paris right bank", price: "€45", fixed: true, conf: "official", note: "Same price day and night.", src: "https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr&profil=tout" },
    { route: "Orly ↔ Paris left bank", price: "€36", fixed: true, conf: "official", note: "Only for trips within Paris. Other towns are metered.", src: "https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr&profil=tout" }
  ],
  mad: [
    { route: "Barajas ↔ inside the M-30", price: "€33", fixed: true, conf: "official", note: "24 hours a day, no supplements allowed.", src: "https://diario.madrid.es/blog/notas-de-prensa/madrid-actualiza-las-tarifas-para-el-taxi-con-una-subida-de-236-para-2026/" },
    { route: "Barajas → outside the M-30", price: "Meter, min €22", fixed: false, conf: "official", note: "Metered, with a €22 minimum for trips up to 9 km.", src: "https://diario.madrid.es/blog/notas-de-prensa/madrid-actualiza-las-tarifas-para-el-taxi-con-una-subida-de-236-para-2026/" }
  ],
  rom: [
    { route: "Fiumicino ↔ inside the Aurelian Walls", price: "€55", fixed: true, conf: "official", note: "Per car, Rome-licensed (white) taxis. Fiumicino-licensed taxis charge more.", src: "https://www.adr.it/web/aeroporti-di-roma-en/taxi" },
    { route: "Ciampino ↔ inside the Aurelian Walls", price: "€40", fixed: true, conf: "reported", note: "Set by Roma Capitale in 2024; confirm with the driver.", src: "https://www.hemenhesap.com/en/rome-airport-taxi-fare" }
  ],
  tyo: [
    { route: "Haneda ↔ Chiyoda ward", price: "¥7,600 · night ¥9,000", fixed: true, conf: "reported", note: "Night is 22:00–5:00. Tolls extra. Chuo, Minato and some other wards are metered.", src: "https://app.nearme.jp/en_us/blog/articles/2026-03-18-haneda-airport-fixed-fare-taxi-guide/" },
    { route: "Narita ↔ Tokyo", price: "Fixed by zone", fixed: true, conf: "reported", note: "Price depends on your destination zone, plus tolls. Ask for the fixed fare (teigaku) at the taxi stand.", src: "https://www.narita-airport.jp/en/access/taxi" }
  ],
  sel: [
    { route: "Incheon ↔ Seoul (International Taxi)", price: "Fixed by zone", fixed: true, conf: "reported", note: "Flat fare by destination zone, about ₩70,000 to west Seoul. Book through the International Taxi service.", src: "https://www.airport.kr/ap_en/1515/subview.do" }
  ],
  tor: [
    { route: "Pearson ↔ downtown Toronto", price: "Fixed by zone, about C$53–63", fixed: true, conf: "reported", note: "Pearson taxis use flat rates by zone. Check the official estimator.", src: "https://www.torontopearson.com/en/transportation-and-parking/taxis-and-limos/estimate" }
  ],
  chi: [
    { route: "O'Hare ↔ downtown", price: "Meter, about $50", fixed: false, conf: "official", note: "No flat fare. Shared ride from the cab stand: $24 per person.", src: "https://www.flychicago.com/ohare/tofrom/taxi/Pages/default.aspx" }
  ],
  sf: [
    { route: "SFO → San Francisco", price: "Meter + $6", fixed: false, conf: "official", note: "No flat fare. Metered, plus a $6 SFO pickup fee.", src: "https://www.sfmta.com/en/node/43907" }
  ],
  lon: [
    { route: "Heathrow ↔ central London", price: "Meter, about £61–114", fixed: false, conf: "reported", note: "Black cabs are metered. TfL's published range.", src: "https://www.tfl.gov.uk/taxifares" }
  ],
  bcn: [
    { route: "El Prat ↔ city centre", price: "Meter + €4.60", fixed: false, conf: "reported", note: "No fixed fare. Airport supplement €4.60, €21 minimum. About €26–36 to Plaça Catalunya.", src: "https://www.barcelona.com/transportation/barcelona-airport-bcn/taxi" }
  ],
  ams: [
    { route: "Schiphol ↔ city centre", price: "Meter, about €50–80", fixed: false, conf: "reported", note: "No official fixed fare. Some companies sell pre-booked fixed prices.", src: "https://www.iamsterdam.com/en/travel-stay/getting-around/taxis-in-amsterdam" }
  ],
  ist: [
    { route: "Istanbul Airport ↔ Taksim", price: "Meter", fixed: false, conf: "reported", note: "No official fixed fare. Use the meter.", src: "https://www.hemenhesap.com/en/istanbul-airport-to-taksim" }
  ],
  dxb: [
    { route: "DXB → anywhere", price: "Meter, starts AED 20", fixed: false, conf: "reported", note: "No fixed fare. Airport trips start at AED 20 (vans AED 25).", src: "https://gulfnews.com/living-in-uae/transport/dubai-taxi-fares-cheapest-time-to-book-1.500700322" }
  ],
  sin: [
    { route: "Changi → anywhere", price: "Meter + airport surcharge", fixed: false, conf: "reported", note: "No fixed fare. Airport surcharge about S$6–8 depending on time.", src: "https://www.changiairport.com/en/airport-guide/transport/leaving-the-airport.html" }
  ],
  bkk: [
    { route: "Suvarnabhumi / Don Mueang → anywhere", price: "Meter + ฿50", fixed: false, conf: "official", note: "No fixed fare. ฿50 airport queue fee, plus expressway tolls.", src: "https://www.thailand.go.th/issue-focus-detail/001_08_001?hl=en" }
  ],
  tlv: [
    { route: "Ben Gurion ↔ Tel Aviv", price: "Meter", fixed: false, conf: "reported", note: "No official fixed fare found. Metered, plus the ₪5 airport pickup extra.", src: "" }
  ],
  ber: [
    { route: "BER ↔ Berlin", price: "Meter", fixed: false, conf: "reported", note: "Metered. Fixed-price info not verified yet.", src: "" }
  ],
  hkg: [
    { route: "HKG ↔ city", price: "Meter + tolls", fixed: false, conf: "reported", note: "Metered, plus tunnel and bridge tolls. Not verified yet.", src: "" }
  ]
};
