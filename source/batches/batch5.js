// Batch 5 tariffs — researched 24 Nov 2026 from web search results (official sites could not be fetched).
// See each entry's note/src. Where a waiting-speed threshold was not published, slowKmh is the speed at
// which the time rate equals the distance rate (derived). conf "none" = no usable city tariff found;
// those entries carry rough placeholder rates only.
CITIES.push(
  // ---- Greece (national tariff; waiting €15/h carried over from the existing Rhodes/Heraklion entries) ----
  { id: "cfu", name: "Corfu", cc: "GR", lat: 39.6243, lon: 19.9217, r: 12, currency: "EUR", units: "km",
    flag: 1.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 4.00,
    alts: [{ label: "Tariff 2 (night)", from: 0, to: 5, days: "all", tiers: [[0, 1.25]] }],
    opt: [["Airport pickup", 4.00]],
    conf: "reported", asOf: "Greek national tariff, unchanged per Sept 2026 reports",
    note: "Greek national meter rates are assumed; island drivers often quote set prices instead, so check the price board at the rank or agree the fare first. Expect queues at the airport at peak arrival times.",
    src: "https://greekcitytimes.com/2026/09/17/airport-taxi-fares-to-rise-in-athens-and-thessaloniki/" },
  { id: "jtr", name: "Santorini", cc: "GR", lat: 36.4167, lon: 25.4317, r: 10, currency: "EUR", units: "km",
    flag: 1.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 4.00,
    alts: [{ label: "Tariff 2 (night)", from: 0, to: 5, days: "all", tiers: [[0, 1.25]] }],
    opt: [["Airport pickup", 4.00]],
    conf: "reported", asOf: "Greek national tariff, unchanged per Sept 2026 reports",
    note: "Santorini has very few taxis and long queues in summer, and most rides are charged at set route prices rather than by meter, so agree the fare first or pre-book. The meter figures here are the national Greek rates.",
    src: "https://santorinidave.com/santorini-taxi-transfer" },
  { id: "jmk", name: "Mykonos", cc: "GR", lat: 37.4467, lon: 25.3289, r: 8, currency: "EUR", units: "km",
    flag: 1.80, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 10, timeAmt: 15 / 360, slowKmh: 15, both: false, min: 4.00,
    alts: [{ label: "Tariff 2 (night)", from: 0, to: 5, days: "all", tiers: [[0, 1.25]] }],
    opt: [["Airport pickup", 4.00]],
    conf: "reported", asOf: "Greek national tariff, unchanged per Sept 2026 reports",
    note: "Mykonos has a severe taxi shortage from June to September, with 30–60 minute queues at the airport and ports; prices quoted in summer are often well above the meter. Agree the fare first or pre-book.",
    src: "https://www.davestravelpages.com/mykonos-airport-taxi/" },
  // ---- Italy ----
  { id: "pmo", name: "Palermo", cc: "IT", lat: 38.1157, lon: 13.3615, r: 30, currency: "EUR", units: "km",
    flag: 3.06, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.00]], timeSec: 10, timeAmt: 18 / 360, slowKmh: 18, both: false, min: 4.59,
    alts: [],
    opt: [],
    conf: "none", asOf: "Municipal tariff cited 2025 (per-km rate not found)",
    note: "The €3.06 start, €4.59 minimum and €18/h waiting are reported from the municipal tariff, but no per-km rate was found, so the €1.00/km used here is only a placeholder. Check the tariff card in the cab; airport trips use fixed zone fares.",
    src: "https://www.blogsicilia.it/palermo/tariffe-taxi-sicilia-palermo-catania-uber-2025/1146053/" },
  { id: "cta", name: "Catania", cc: "IT", lat: 37.5079, lon: 15.0830, r: 15, currency: "EUR", units: "km",
    flag: 4.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.60]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "1 Jul 2026 (reported)",
    note: "New municipal tariff from 1 July 2026: start up from €3 to €4 and €1.60/km (previously €1). No waiting rate, night supplement or minimum fare was found, so they are not included.",
    src: "https://www.money.it/quanto-costa-una-corsa-in-taxi-nelle-grandi-citta-italiane" },
  { id: "cag", name: "Cagliari", cc: "IT", lat: 39.2238, lon: 9.1217, r: 15, currency: "EUR", units: "km",
    flag: 3.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.10]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [["Night supplement (22:00–07:00)", 3.00]],
    conf: "reported", asOf: "Undated (aggregator)",
    note: "€3 start and €1.10/km in the city (higher outside the city), from fare aggregators rather than the Comune. No waiting rate was found; a €3 night supplement applies from 22:00 to 07:00.",
    src: "https://www.rabbittranspoland.com/post/what-are-taxis-like-in-sardinia" },
  { id: "bri", name: "Bari", cc: "IT", lat: 41.1171, lon: 16.8719, r: 15, currency: "EUR", units: "km",
    flag: 3.50, inclKm: 0, stepKm: 0.111, tiers: [[0, 0.90]], timeSec: 16.3, timeAmt: 0.10, slowKmh: 24, both: false, min: 7.00,
    alts: [],
    opt: [],
    conf: "official", asOf: "Comune di Bari tariff, 5 Feb 2024",
    note: "Meter ticks 10¢ every 111 m (€0.90/km), later rising to €1.20 and €1.60/km at bands not modelled here, so long trips will cost more than shown. One report says the minimum fare rose to €9; the airport uses fixed zone fares.",
    src: "https://www.comune.bari.it/documents/20181/52364246/05-02-2024+Nuove+tariffe+trasporto+taxi+ENG.pdf/ae765c9f-f64d-4d8e-bb13-1344ebe331fe" },
  { id: "blq", name: "Bologna", cc: "IT", lat: 44.4949, lon: 11.3426, r: 15, currency: "EUR", units: "km",
    flag: 3.90, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.45]], timeSec: 10, timeAmt: 29.30 / 360, slowKmh: 20, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "Jan 2025 tariff (reported 2026)",
    note: "Fares rose about 16% in January 2025: €3.90 start from a rank (up to €8.15 when booked by radio or app), €1.45/km and €29.30/h in traffic. Night and holiday rates were not found.",
    src: "https://www.money.it/quanto-costa-una-corsa-in-taxi-nelle-grandi-citta-italiane" },
  { id: "trn", name: "Turin", cc: "IT", lat: 45.0703, lon: 7.6869, r: 20, currency: "EUR", units: "km",
    flag: 3.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.35]], timeSec: 60, timeAmt: 0.43, slowKmh: 19, both: false, min: 0,
    alts: [{ label: "Tariff 2 (night, Sun & holidays)", from: 0, to: 24, days: "sun", flag: 6.00 }],
    opt: [],
    conf: "reported", asOf: "Undated (booking site)",
    note: "Figures come from a booking site and may be out of date: €3.50 start (€6.00 at night, Sundays and holidays), €1.35/km and €0.43/min waiting. Night hours were not stated, so only Sundays get the higher start here.",
    src: "https://www.welcomepickups.com/it/?p=341757" },
  // ---- Spain ----
  { id: "grx", name: "Granada", cc: "ES", lat: 37.1773, lon: -3.5986, r: 20, currency: "EUR", units: "km",
    flag: 1.60, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.99]], timeSec: 10, timeAmt: 21.84 / 360, slowKmh: 22, both: false, min: 4.25,
    alts: [
      { label: "Tariff 2 (night 22–07)", from: 22, to: 7, days: "all", flag: 2.02, tiers: [[0, 1.18]] },
      { label: "Tariff 2 (Sat/Sun/holiday)", from: 0, to: 24, days: "weekend", flag: 2.02, tiers: [[0, 1.18]] }
    ],
    opt: [["Large bag", 0.53], ["Train/bus station pickup", 0.53]],
    conf: "official", asOf: "Urban tariff (BOJA 2023, cited 2026)",
    note: "Tariff 2 applies at night 22:00–07:00 (from 21:00 on Fridays) and all day on Saturdays and holidays; a special night start of €2.47 applies on Saturdays and holidays from 01:00 to 06:00. Outside the city limits (including the airport) fares are not set by the meter, so ask first.",
    src: "https://granada.org/inet/wordenanz.nsf/e10bc5a24ff02353c1256e2800626524/95da47365e841500c1258a0e0040c106/$FILE/1271-autorizacion-tarifas-auto-taxi.pdf" },
  // ---- Germany / Austria ----
  { id: "ham", name: "Hamburg", cc: "DE", lat: 53.5511, lon: 9.9937, r: 25, currency: "EUR", units: "km",
    flag: 4.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.70], [9, 2.00]], timeSec: 60, timeAmt: 38 / 60, slowKmh: 14, both: false, min: 0,
    alts: [],
    opt: [["Large vehicle (Großraum)", 8.00]],
    conf: "reported", asOf: "1 Feb 2025",
    note: "Single all-day tariff since Feb 2025: €4.50 start, €2.70/km for the first 9 km, then €2.00/km, and €38/h waiting. Booked rides can also be sold at a fixed price.",
    src: "https://taxi-times.com/hamburg-fixe-festpreise-und-grosse-aenderungen-beim-taxitarif" },
  { id: "cgn", name: "Cologne", cc: "DE", lat: 50.9375, lon: 6.9603, r: 15, currency: "EUR", units: "km",
    flag: 4.90, inclKm: 0.03448, stepKm: 0.03448, tiers: [[0, 2.90]], timeSec: 60, timeAmt: 0.60, slowKmh: 12, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "official", asOf: "1 Jun 2026 (to 28 Feb 2027)",
    note: "City tariff: €4.90 start, €2.90/km, €0.60/min waiting, the same day and night. From 1 March 2027 it rises to €5.00 and €3.00/km; fixed prices may be agreed when booking.",
    src: "https://www.stadt-koeln.de/politik-und-verwaltung/presse/mitteilungen/28285/index.html" },
  { id: "szg", name: "Salzburg", cc: "AT", lat: 47.8095, lon: 13.0550, r: 12, currency: "EUR", units: "km",
    flag: 4.90, inclKm: 0, stepKm: 0.1, tiers: [[0, 3.10]], timeSec: 10, timeAmt: 60 / 360, slowKmh: 19, both: false, min: 0,
    alts: [
      { label: "Night (21–06)", from: 21, to: 6, days: "all", flag: 6.20 },
      { label: "Sunday", from: 0, to: 24, days: "sun", flag: 6.20 }
    ],
    opt: [],
    conf: "reported", asOf: "Tariff order 5 Dec 2024 (reported)",
    note: "€4.90 start (€6.20 at night 21:00–06:00 and on Sundays), €3.10/km and €60/h waiting, from a fare calculator citing the Dec 2024 order. An older official order shows lower figures, so check the tariff sticker.",
    src: "https://www.taxi-rechner.de/taxitarif-salzburg/181" },
  // ---- Slovakia / Baltics: no regulated tariff ----
  { id: "bts", name: "Bratislava", cc: "SK", lat: 48.1486, lon: 17.1077, r: 15, currency: "EUR", units: "km",
    flag: 2.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.00]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "No regulated tariff",
    note: "Fares are not set by the state; each company sets its own (reported €0.40–1.50/km), so the rates here are rough placeholders. Use a company or app with a quoted price, or check the sticker and agree the fare first.",
    src: "https://www.visitbratislava.com/informations/taxi/" },
  { id: "vno", name: "Vilnius", cc: "LT", lat: 54.6872, lon: 25.2797, r: 15, currency: "EUR", units: "km",
    flag: 1.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.90]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "No regulated tariff",
    note: "There are no state-set taxi fares; each company sets its own and must run a meter, and rates rise on weekend and holiday evenings. The rates here are rough placeholders, so use an app quote or agree the price first.",
    src: "https://www.gobytaxi.com/europe/lithuania/vilnius" },
  { id: "rix", name: "Riga", cc: "LV", lat: 56.9496, lon: 24.1052, r: 20, currency: "EUR", units: "km",
    flag: 2.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.80]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "No maximum tariff",
    note: "Riga has no maximum taxi tariffs; each company posts its rates on the rear doors, so read them before getting in. The rates here are rough placeholders only.",
    src: "https://www.liveriga.com/en/21-taxi" },
  { id: "tll", name: "Tallinn", cc: "EE", lat: 59.4370, lon: 24.7536, r: 15, currency: "EUR", units: "km",
    flag: 2.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.80]], timeSec: 60, timeAmt: 0, slowKmh: 0, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "Company tariffs",
    note: "Each company sets its own prices and must show them on the window sticker; drivers must tell you the maximum cost before the trip. The rates here are rough placeholders, so check the sticker or use an app quote.",
    src: "https://www.tallinn.ee/Information-for-taxi-service-providers" },
  // ---- France (national maximums; local prefecture tariffs not found) ----
  { id: "lys", name: "Lyon", cc: "FR", lat: 45.7640, lon: 4.8357, r: 15, currency: "EUR", units: "km",
    flag: 4.48, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.30]], timeSec: 10, timeAmt: 42.15 / 360, slowKmh: 15, both: false, min: 8.00,
    alts: [],
    opt: [["Immediate booking", 2.00], ["Advance booking", 4.00]],
    conf: "official", asOf: "French national caps 2026",
    note: "National maximum rates are used because the 2026 Rhône prefecture tariff was not found. Night, Sunday and holiday rides use the higher Tarif B (up to +50% per km), which is not modelled.",
    src: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34349" },
  { id: "mrs", name: "Marseille", cc: "FR", lat: 43.2965, lon: 5.3698, r: 15, currency: "EUR", units: "km",
    flag: 4.48, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.30]], timeSec: 10, timeAmt: 42.15 / 360, slowKmh: 15, both: false, min: 8.00,
    alts: [],
    opt: [["Booking", 4.00]],
    conf: "official", asOf: "French national caps 2026",
    note: "National maximum rates are used because the 2026 Bouches-du-Rhône tariff was not found. Night, Sunday and holiday rides cost more per km (up to +50%), which is not modelled.",
    src: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34349" },
  { id: "bod", name: "Bordeaux", cc: "FR", lat: 44.8378, lon: -0.5792, r: 15, currency: "EUR", units: "km",
    flag: 4.48, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.30]], timeSec: 10, timeAmt: 42.15 / 360, slowKmh: 15, both: false, min: 8.00,
    alts: [],
    opt: [["Booking", 4.00]],
    conf: "official", asOf: "French national caps 2026",
    note: "National maximum rates are used; Bordeaux's own figures are set by Gironde prefecture order no. 2025-101 (28 Feb 2025), which could not be read. Night and Sunday rides cost more per km, and tolls are extra.",
    src: "https://www.bordeaux.fr/se-deplacer-en-taxi-a-bordeaux" }
);

Object.assign(AIRPORTS, {
  cfu: [
    { route: "CFU Airport ↔ Corfu Town", price: "About €15 day / €20 night", fixed: false, conf: "reported", note: "About 10 minutes; figures are from transfer operators. Queues form at peak arrival times.", src: "https://Corfu-airport.com/corfu-airport-taxi/" },
    { route: "Corfu Port ↔ Old Town", price: "About €10", fixed: false, conf: "reported", note: "Operator's route-list figure (about 7 minutes); agree the price at the rank.", src: "https://Corfu-airport.com/corfu-airport-taxi/" }
  ],
  jtr: [
    { route: "JTR Airport ↔ Fira", price: "About €25–35", fixed: true, conf: "reported", note: "Set route prices, higher at night and in high season. The few taxis mean long queues, so pre-booking is common.", src: "https://santorinidave.com/santorini-taxi-transfer" },
    { route: "Athinios Port ↔ Fira", price: "About €25–35", fixed: true, conf: "reported", note: "Taxis at the ferry port are not guaranteed; agree the price before boarding.", src: "https://santorinidave.com/santorini-taxi-transfer" }
  ],
  jmk: [
    { route: "JMK Airport ↔ Mykonos Town", price: "About €20–50", fixed: false, conf: "reported", note: "Sources range widely (2025–26), with summer and night fares at the top end. Expect long queues in peak season.", src: "https://www.davestravelpages.com/mykonos-airport-taxi/" },
    { route: "New Port (Tourlos) ↔ Mykonos Town", price: "About €10–25", fixed: false, conf: "reported", note: "Sea bus between the New and Old ports is about €2.", src: "https://greektriplanner.me/transfers/mykonos-port-to-hotel-transfer" }
  ],
  pmo: [
    { route: "PMO Airport ↔ Palermo (Viale Michelangelo / Viale Lazio)", price: "€39", fixed: true, conf: "reported", note: "2025 fixed zone fare, the same day, night and holidays. Corso Calatafimi / Corso Vittorio Emanuele is €44 and Stazione Centrale / Brancaccio €50.", src: "https://www.sicurauto.it/news/attualita-e-curiosita/taxi-palermo-aeroporto-e-viceversa-tariffe/" }
  ],
  cta: [
    { route: "CTA Airport ↔ Piazza Duomo / Stazione Centrale", price: "€27", fixed: true, conf: "reported", note: "Trial fixed fare valid until 31 Dec 2026, so check whether it was renewed.", src: "https://bluekeys.it/it/blog/catania-airport-to-catania-city-centre-transfer" }
  ],
  cag: [
    { route: "CAG Airport ↔ Cagliari centre", price: "From about €17–20", fixed: false, conf: "reported", note: "Metered. The airport gives a daytime minimum of €17 on its website and about €20 in its 2026 service charter; luggage, night and holidays cost more.", src: "https://www.airporttransferportal.com/it/airport-guides/cag" }
  ],
  bri: [
    { route: "BRI Airport ↔ Bari Centrale / Porto", price: "€25", fixed: true, conf: "official", note: "Fixed zone fare including supplements (Palese and nearby districts €20).", src: "https://www.comune.bari.it/documents/20181/52364246/05-02-2024+Nuove+tariffe+trasporto+taxi+ENG.pdf/ae765c9f-f64d-4d8e-bb13-1344ebe331fe" }
  ],
  blq: [
    { route: "BLQ Airport ↔ Bologna centre", price: "About €15–25", fixed: false, conf: "reported", note: "Metered, with no official fixed fare; about 6–7 km. The Marconi Express shuttle costs €12.80.", src: "https://www.airporttransferportal.com/it/airport-guides/blq" }
  ],
  trn: [
    { route: "TRN Caselle Airport ↔ Turin centre", price: "€40 max", fixed: true, conf: "reported", note: "Guaranteed municipal maximum including night and holiday supplements (Nov 2025). Lingotto Fiere and the hospitals area are €47.", src: "https://www.sicurauto.it/news/taxi-torino-per-caselle-numero-e-tariffe/" }
  ],
  grx: [
    { route: "GRX Airport ↔ Granada centre", price: "About €25–35", fixed: false, conf: "reported", note: "About 18 km, served by the airport taxi association; estimates only, so ask the driver first.", src: "https://www.lovegranada.com/transport/granada-taxis/" }
  ],
  ham: [
    { route: "HAM Airport ↔ Hauptbahnhof / centre", price: "About €30–45", fixed: false, conf: "reported", note: "Metered, about 25 minutes. Estimates vary from €35 to €60, and the meter tariff gives about €31 for 10 km.", src: "https://www.taxirechner.de/flughafen/hamburg/" }
  ],
  cgn: [
    { route: "CGN Airport ↔ Cologne centre", price: "About €40–50", fixed: false, conf: "reported", note: "Metered, about 15 km and 15–20 minutes, longer at rush hour.", src: "https://www.taxirechner.de/flughafen/koeln-bonn/" }
  ],
  szg: [
    { route: "SZG Airport ↔ Salzburg centre", price: "About €15–20", fixed: false, conf: "reported", note: "Metered; about 4 km. This range is an estimate from the meter tariff; no published airport fare was found.", src: "https://salzburg.info/de/reiseinfos/anreise-verkehr/taxi" }
  ],
  bts: [
    { route: "BTS Airport ↔ Bratislava centre", price: "About €15–20", fixed: false, conf: "reported", note: "Metered at company rates; pre-booked transfers are about €21–28. Bus 61 costs €1.20.", src: "https://www.taxibambino.com/single-post/taxi-bratislava-a-price-and-booking-guide" }
  ],
  vno: [
    { route: "VNO Airport ↔ Old Town (Cathedral Square)", price: "About €10–15", fixed: false, conf: "reported", note: "City site says about €10; taxis waiting at arrivals can charge more, so app or pre-booked rides are cheaper.", src: "https://www.govilnius.lt/planes" }
  ],
  rix: [
    { route: "RIX Airport ↔ Riga centre", price: "About €18–28", fixed: false, conf: "reported", note: "Check the rates on the rear door before getting in.", src: "https://www.liveriga.com/en/21-taxi" }
  ],
  tll: [
    { route: "TLL Airport ↔ Tallinn centre", price: "About €10–15", fixed: false, conf: "reported", note: "About 15 minutes; prices depend on the company, so check the sticker.", src: "https://visittallinn.ee/eng/visitor/faq" }
  ],
  lys: [
    { route: "LYS Airport ↔ Lyon centre", price: "€55 day / €75 night", fixed: true, conf: "reported", note: "Flat prices from the airport taxi group (GIE Taxis Airport); other estimates are about €50–75.", src: "https://en.visiterlyon.com/stay/access-come-and-move-in-lyon/transport-and-transfers/gie-taxis-airport" }
  ],
  mrs: [
    { route: "MRS Airport ↔ Marseille centre", price: "About €60 day / €70 night", fixed: false, conf: "reported", note: "Metered on the prefecture tariff with no airport flat fare; about 27 km.", src: "https://www.airporttransferportal.com/ar/airport-guides/mrs/cost-to-city" }
  ],
  bod: [
    { route: "BOD Airport ↔ Bordeaux centre", price: "About €35 day / €45 night", fixed: false, conf: "official", note: "Indicative metered price given by the airport; it varies with traffic.", src: "https://www.bordeaux.aeroport.fr/acces-transports/taxis" }
  ]
});
