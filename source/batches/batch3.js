// Batch 3 tariffs — researched 24 Nov 2026 from web search results (official sites could not be fetched).
// See each entry's note/src. Where a waiting-speed threshold was not published, slowKmh is the speed at
// which the time rate equals the distance rate (how meters normally switch).
CITIES.push(
  { id: "mla", name: "Valletta", cc: "MT", lat: 35.8989, lon: 14.5146, r: 15, currency: "EUR", units: "km",
    flag: 3.50, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.00]], timeSec: 60, timeAmt: 0, slowKmh: 999, both: false, min: 0,
    alts: [],
    opt: [["Christmas Day / New Year's Day", 4.50]],
    conf: "none", asOf: "no current meter tariff found",
    note: "White taxis mostly charge Transport Malta's fixed maximum fares between towns (e.g. Sliema–Valletta about €15) rather than the meter; agree the fare first, or use Bolt/eCabs, which are usually cheaper. These meter rates are placeholders.",
    src: "https://www.transport.gov.mt/land/other-public-transport/taxis-829" },
  { id: "dub", name: "Dublin", cc: "IE", lat: 53.3498, lon: -6.2603, r: 20, currency: "EUR", units: "km",
    flag: 4.40, inclKm: 0.5, stepKm: 0.1, tiers: [[0, 1.32], [15, 1.72]], timeSec: 60, timeAmt: 0.47, slowKmh: 21, both: false, min: 0,
    alts: [
      { label: "Premium (Sunday/holiday)", from: 0, to: 24, days: "sun", flag: 5.40, tiers: [[0, 1.81], [15, 2.20]], timeAmt: 0.64 },
      { label: "Premium (20:00–08:00)", from: 20, to: 8, days: "all", flag: 5.40, tiers: [[0, 1.81], [15, 2.20]], timeAmt: 0.64 }
    ],
    opt: [["Pre-booking fee", 3.00], ["Each extra adult", 1.00]],
    conf: "official", asOf: "NTA maximum fares, 1 Dec 2024",
    note: "National maximum fare (S.I. 479/2024): standard rate Mon–Sat 08:00–20:00, premium rate at night, Sundays and public holidays. The higher per-km rate starts after about 15 km (fare over €23.60 standard / €31.80 premium); a special rate applies over Christmas and New Year's Eve.",
    src: "https://www.irishstatutebook.ie/eli/2024/si/479/made/en/print" },
  { id: "edi", name: "Edinburgh", cc: "GB", lat: 55.9533, lon: -3.1883, r: 15, currency: "GBP", units: "mi",
    flag: 3.60, inclKm: 0.43, stepKm: 0.1, tiers: [[0, 2.13], [1.7, 1.83]], timeSec: 30, timeAmt: 0.30, slowKmh: 17, both: false, min: 0,
    alts: [
      { label: "Tariff 2 (weekend)", from: 0, to: 24, days: "weekend", flag: 4.80 },
      { label: "Tariff 2 (18:00–06:00)", from: 18, to: 6, days: "all", flag: 4.80 }
    ],
    opt: [],
    conf: "reported", asOf: "council tariff from 25 Jul 2026",
    note: "Council tariff: £3.60 for the first 430 m (Tariff 1, Mon–Fri 06:00–18:00), then a unit per 141 m (per 164 m after 1.7 km) or per 30 s waiting. The 30p unit price is worked out from the council's 2-mile/5-mile examples (£9.30 day, £10.50 night); weekend daytime may use Tariff 3 (£4.60 start), and Tariff 4 (£5.75) covers holidays.",
    src: "https://www.edinburgh.gov.uk/downloads/file/40420/taxi-fare-table-from-25-july-2026" },
  { id: "cph", name: "Copenhagen", cc: "DK", lat: 55.6761, lon: 12.5683, r: 20, currency: "DKK", units: "km",
    flag: 39, inclKm: 0, stepKm: 0.1, tiers: [[0, 11.00]], timeSec: 60, timeAmt: 6.75, slowKmh: 999, both: true, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "2025 guides",
    note: "Danish taxi companies set their own prices and must show them in the car; this is a commonly cited Taxa 4x35 weekday tariff (start + per km + per minute). Evenings and weekends are reported at about DKK 49 start and DKK 14.70/km, but the hours weren't given, so they aren't included here.",
    src: "https://www.copenhagentourism.org/taxi-copenhagen-uber/" },
  { id: "sto", name: "Stockholm", cc: "SE", lat: 59.3293, lon: 18.0686, r: 25, currency: "SEK", units: "km",
    flag: 59, inclKm: 0, stepKm: 0.1, tiers: [[0, 14.90]], timeSec: 10, timeAmt: 565 / 360, slowKmh: 999, both: true, min: 0,
    alts: [{ label: "Weekend rate", from: 0, to: 24, days: "weekend", timeAmt: 595 / 360 }],
    opt: [],
    conf: "reported", asOf: "Taxi Stockholm 2026",
    note: "Swedish taxis set their own prices: check the yellow comparison-price (jämförpris) sticker on the rear window before you get in, since some firms charge far more. This is Taxi Stockholm's tariff (comparison price SEK 349, or 357 from Friday 15:00 to Monday 06:00).",
    src: "https://www.taxistockholm.se/en/prices" },
  { id: "osl", name: "Oslo", cc: "NO", lat: 59.9139, lon: 10.7522, r: 20, currency: "NOK", units: "km",
    flag: 100, inclKm: 0, stepKm: 0.1, tiers: [[0, 15.00]], timeSec: 60, timeAmt: 7.5, slowKmh: 999, both: true, min: 0,
    alts: [],
    opt: [["Oslo toll package", 23]],
    conf: "none", asOf: "no verified meter tariff",
    note: "Oslo taxi firms set their own prices (start + distance + time, more at night and weekends); check the price shown in the car or ask for a fixed price. These rates are rough placeholders from fare-guide sites.",
    src: "https://www.oslotaxi.no/en/prices" },
  { id: "hel", name: "Helsinki", cc: "FI", lat: 60.1699, lon: 24.9384, r: 20, currency: "EUR", units: "km",
    flag: 5.70, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.14]], timeSec: 60, timeAmt: 1.14, slowKmh: 999, both: true, min: 14.40,
    alts: [
      { label: "Sunday/holiday", from: 0, to: 24, days: "sun", flag: 8.00, tiers: [[0, 1.30]] },
      { label: "Evening/night (18–06)", from: 18, to: 6, days: "all", flag: 8.00, tiers: [[0, 1.30]] }
    ],
    opt: [["Harbour boom fee", 3.20]],
    conf: "reported", asOf: "Taksi Helsinki price list (2025)",
    note: "Finnish taxi prices are unregulated, so each company sets its own; this is Taksi Helsinki's list (charged per km and per minute together). The driver must tell you beforehand if the fare will exceed €40.",
    src: "https://taksihelsinki.fi/?p=3253" },
  { id: "rek", name: "Reykjavik", cc: "IS", lat: 64.1466, lon: -21.9426, r: 15, currency: "ISK", units: "km",
    flag: 880, inclKm: 0, stepKm: 0.1, tiers: [[0, 477], [4, 364]], timeSec: 10, timeAmt: 7800 / 360, slowKmh: 21, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "2025 guide",
    note: "Icelandic taxis run on approved meters or an agreed price; rates differ by company and are higher at night and weekends (not included). Figures are from a tour-company guide; other sites quote about ISK 730 start and ISK 351/km.",
    src: "https://www.iceland-highlights.com/guide-to-taxis-in-iceland/" },
  { id: "zrh", name: "Zurich", cc: "CH", lat: 47.3769, lon: 8.5417, r: 15, currency: "CHF", units: "km",
    flag: 6.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 3.80]], timeSec: 10, timeAmt: 73.80 / 360, slowKmh: 19, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "2024–2026 guides",
    note: "Zurich has had no maximum taxi fare since 2024, so tariffs vary by company (most around CHF 6 start + CHF 3.80/km, but some charge far more); check the tariff displayed in the car. The CHF 73.80/h waiting rate is from fare-calculator sites.",
    src: "https://www.zuerich.com/de/besuchen/taxifahren-zuerich" },
  { id: "gva", name: "Geneva", cc: "CH", lat: 46.2044, lon: 6.1432, r: 15, currency: "CHF", units: "km",
    flag: 6.30, inclKm: 0, stepKm: 0.1, tiers: [[0, 3.20]], timeSec: 10, timeAmt: 52.50 / 360, slowKmh: 16, both: false, min: 0,
    alts: [
      { label: "Tariff II (Sunday/holiday)", from: 0, to: 24, days: "sun", tiers: [[0, 3.80]] },
      { label: "Tariff II (Saturday night)", from: 18, to: 6.5, days: "sat", tiers: [[0, 3.80]] },
      { label: "Tariff II (night)", from: 20.5, to: 6.5, days: "weekday", tiers: [[0, 3.80]] }
    ],
    opt: [["Luggage 5–30 kg (each)", 1.50], ["Airport pick-up contribution", 1.50]],
    conf: "official", asOf: "Canton of Geneva tariff (2022 law)",
    note: "Official cantonal tariff: Tariff I Mon–Fri 06:30–20:30 and Sat 06:30–18:00; Tariff II at night, Sundays, holidays, for more than 3 passengers or trips outside the canton. The CHF 52.50/h waiting rate is from fare sites.",
    src: "https://www.ge.ch/document/30851/annexe/0" },
  { id: "fra", name: "Frankfurt", cc: "DE", lat: 50.1109, lon: 8.6821, r: 20, currency: "EUR", units: "km",
    flag: 4.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.40]], timeSec: 10, timeAmt: 38 / 360, slowKmh: 16, both: false, min: 0,
    alts: [],
    opt: [["Large vehicle (van)", 7.00]],
    conf: "reported", asOf: "city tariff 18 Dec 2024",
    note: "One flat per-km rate day and night. Fixed prices booked by phone or app are also allowed (€2.40–4.00/km with no start or waiting charge).",
    src: "https://www.taxi-rechner.de/taxitarif-frankfurt-am-main/85" },
  { id: "bru", name: "Brussels", cc: "BE", lat: 50.8503, lon: 4.3517, r: 15, currency: "EUR", units: "km",
    flag: 2.60, inclKm: 0, stepKm: 0.1, tiers: [[0, 2.30]], timeSec: 60, timeAmt: 0.60, slowKmh: 999, both: true, min: 8.00,
    alts: [{ label: "Night (22–06)", from: 22, to: 6, days: "all", flag: 4.60 }],
    opt: [],
    conf: "official", asOf: "Brussels Region tariff (2024 reform)",
    note: "Street-hail tariff of the Brussels-Capital Region (per km plus per minute, €8 minimum, €2 night surcharge); pre-booked rides are cheaper (€1.50 + €1.50/km + €0.40/min). Trips starting at Brussels Airport (Zaventem) fall under Zaventem's rules instead.",
    src: "https://be.brussels/en/transport-mobility/public-transport/shared-mobility-and-taxis/taxis-brussels" },
  { id: "svq", name: "Seville", cc: "ES", lat: 37.3891, lon: -5.9845, r: 15, currency: "EUR", units: "km",
    flag: 1.62, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.10]], timeSec: 10, timeAmt: 25.21 / 360, slowKmh: 23, both: false, min: 4.40,
    alts: [
      { label: "Tariff 3 (weekend night)", from: 0, to: 7, days: "weekend", flag: 2.44, tiers: [[0, 1.72]], timeAmt: 39.42 / 360 },
      { label: "Tariff 2 (weekend)", from: 7, to: 24, days: "weekend", flag: 1.95, tiers: [[0, 1.38]], timeAmt: 31.54 / 360 },
      { label: "Tariff 2 (night)", from: 21, to: 7, days: "all", flag: 1.95, tiers: [[0, 1.38]], timeAmt: 31.54 / 360 }
    ],
    opt: [],
    conf: "official", asOf: "BOJA 2025",
    note: "2025 urban tariff approved by the Junta de Andalucía; minimum fare €4.40 (€5.47 Tariff 2, €6.85 Tariff 3). Holidays, Semana Santa and the April Fair use the higher tariffs, and a 3.5% rise was reported in Oct 2026, so fares may be slightly higher.",
    src: "https://www.juntadeandalucia.es/boja/2025/23/BOJA25-023-00002-942-01_00314552.pdf" },
  { id: "vlc", name: "Valencia", cc: "ES", lat: 39.4699, lon: -0.3763, r: 15, currency: "EUR", units: "km",
    flag: 1.85, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.24]], timeSec: 10, timeAmt: 21.82 / 360, slowKmh: 18, both: false, min: 0,
    alts: [
      { label: "Tariff 2 (weekend)", from: 0, to: 24, days: "weekend", flag: 2.60, tiers: [[0, 1.48]], timeAmt: 28.70 / 360 },
      { label: "Tariff 2 (night)", from: 22, to: 6, days: "all", flag: 2.60, tiers: [[0, 1.48]], timeAmt: 28.70 / 360 }
    ],
    opt: [["Airport (Manises) pick-up", 5.40], ["Fallas/Christmas night", 3.00]],
    conf: "reported", asOf: "2025 order + Dec 2025 Tariff 2",
    note: "Tariff 2 (nights, weekends and holidays) is from the Dec 2025 Generalitat resolution; the Tariff 1 day rates are the earlier 2025 figures and may now be about 5–10% higher. The waiting rate for Tariff 1 is from an older report.",
    src: "https://dogv.gva.es/datos/2025/12/30/pdf/2025_52522_es.pdf" },
  { id: "opo", name: "Porto", cc: "PT", lat: 41.1579, lon: -8.6291, r: 15, currency: "EUR", units: "km",
    flag: 2.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 0.73]], timeSec: 60, timeAmt: 0.34, slowKmh: 999, both: true, min: 0,
    alts: [],
    opt: [["Phone/app booking", 0.80]],
    conf: "reported", asOf: "national tariff from 23 Oct 2026",
    note: "Portugal's new national tariff (€2 start + €0.73/km + €0.34/min, luggage supplement abolished) took effect on 23 Oct 2026, but meters have until mid-January 2027 to switch, so some cabs still use the old €3.25-start tariff with a 20% night surcharge.",
    src: "https://www.e-konomista.pt/taxis-bandeirada-mais-barata/" },
  { id: "fnc", name: "Funchal", cc: "PT", lat: 32.6669, lon: -16.9241, r: 12, currency: "EUR", units: "km",
    flag: 4.00, inclKm: 0, stepKm: 0.1, tiers: [[0, 1.00]], timeSec: 60, timeAmt: 0, slowKmh: 999, both: false, min: 0,
    alts: [{ label: "Night", from: 22, to: 7, days: "all", flag: 4.80 }],
    opt: [],
    conf: "none", asOf: "Madeira tariff convention Sept 2025 (start fee only)",
    note: "Madeira sets its own regional taxi tariff: the Funchal start fee is €4.00 by day and €4.80 at night, but the per-km rate was not found, so the distance rate here is a placeholder and waiting isn't counted. Many trips outside Funchal are charged at set prices; ask before you go.",
    src: "https://imt.madeira.gov.pt/images/Documentos%20Noticias/1alt-a-convencao-2019_tarifario-taxis-assinado%2018.09.2025.pdf" },
  { id: "mex", name: "Mexico City", cc: "MX", lat: 19.4326, lon: -99.1332, r: 25, currency: "MXN", units: "km",
    flag: 8.74, inclKm: 0, stepKm: 0.25, tiers: [[0, 4.28]], timeSec: 45, timeAmt: 1.07, slowKmh: 20, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "reported", asOf: "2013 tariff, unchanged in 2025",
    note: "Street-hail 'taxi libre' tariff: MX$8.74 start, then MX$1.07 per 250 m or 45 s. Sitio (rank) taxis charge MX$13.10 + MX$1.30 and radio taxis MX$27.30 + MX$1.84; for safety use a rank, an app or a radio taxi rather than hailing.",
    src: "https://www.motorpasion.com.mx/industria/tarifa-transporte-publico-cdmx-2025" },
  { id: "cun", name: "Cancún", cc: "MX", lat: 21.1619, lon: -86.8515, r: 25, currency: "MXN", units: "km",
    flag: 50, inclKm: 0, stepKm: 0.1, tiers: [[0, 15]], timeSec: 60, timeAmt: 0, slowKmh: 999, both: false, min: 0,
    alts: [],
    opt: [],
    conf: "none", asOf: "no meters in use",
    note: "Cancún taxis don't use meters; fares follow a zone chart (ask to see it) and should be agreed before you get in, with hotel-zone hops around MX$135–270. These rates are placeholders.",
    src: "https://www.fodors.com/world/mexico-and-central-america/mexico/cancun/travel-tips/taxi-travel-2816048" },
  { id: "rio", name: "Rio de Janeiro", cc: "BR", lat: -22.9068, lon: -43.1729, r: 30, currency: "BRL", units: "km",
    flag: 6.30, inclKm: 0, stepKm: 0.1, tiers: [[0, 3.85]], timeSec: 10, timeAmt: 48.51 / 360, slowKmh: 13, both: false, min: 0,
    alts: [
      { label: "Tariff II (Sunday/holiday)", from: 0, to: 24, days: "sun", tiers: [[0, 4.62]] },
      { label: "Tariff II (21–06)", from: 21, to: 6, days: "all", tiers: [[0, 4.62]] }
    ],
    opt: [],
    conf: "reported", asOf: "SMTR tariff from 2 Jan 2026",
    note: "Conventional (yellow) taxi tariff for 2026: Tariff I Mon–Sat 06:00–21:00, Tariff II at night, Sundays and holidays. Executive taxis cost more (R$8.50 + R$6.55/km); the Táxi.Rio app shows the fare up front.",
    src: "https://diariodorio.com/rio-de-janeiro/2026/10/10/mafia-dos-taxis-no-galeao-saiba-como-evitar-golpes-e-cobrancas-abusivas.html" },
  { id: "bue", name: "Buenos Aires", cc: "AR", lat: -34.6037, lon: -58.3816, r: 20, currency: "ARS", units: "km",
    flag: 2550, inclKm: 0, stepKm: 0.2, tiers: [[0, 1275]], timeSec: 60, timeAmt: 255, slowKmh: 12, both: false, min: 0,
    alts: [{ label: "Night +20% (22–06)", from: 22, to: 6, days: "all", mult: 1.2 }],
    opt: [],
    conf: "reported", asOf: "Oct 2026 (announced)",
    note: "City tariff: start = 10 'fichas', then one ficha per 200 m or per minute of waiting; the ficha rose from ARS 192 to 255 in Oct 2026 per press reports (not confirmed on the city site), with a further rise to about ARS 310 planned for Feb 2027. Inflation makes these change often; check the fare card in the cab.",
    src: "https://www.iprofesional.com/negocios/464236-ciudad-prepara-fuerte-suba-en-taxis-de-cuanto-sera-bajada-de-bandera-y-ficha" }
);

Object.assign(AIRPORTS, {
  mla: [
    { route: "MLA Airport → Valletta", price: "€17–20", fixed: true, conf: "reported", note: "Fixed maximum fare per car from the white-taxi kiosk in arrivals; sources give €17 or €20. Sliema/St Julian's is about €20–25.", src: "https://www.hemenhesap.com/en/malta-airport-taxi-fare" }
  ],
  dub: [
    { route: "DUB Airport → city centre", price: "Meter, about €30–45", fixed: false, conf: "reported", note: "About 20–30 minutes; higher at night, on Sundays and public holidays. Aircoach/Dublin Express buses are about €9.", src: "https://www.dublinpublictransport.ie/dublin-airport-taxis" }
  ],
  edi: [
    { route: "EDI Airport → city centre", price: "Meter, about £25–40", fixed: false, conf: "reported", note: "Council tariff applies plus the airport's pick-up charge (the airport's drop-off fee is £8.50 since May 2026). The tram is much cheaper.", src: "https://www.edinburghairport.com/transport-links/taxis" }
  ],
  cph: [
    { route: "CPH Airport → city centre", price: "Meter, about DKK 250–350", fixed: false, conf: "reported", note: "About 20–25 minutes; airport taxis use the meter, no flat rate. The metro to the centre costs about DKK 36.", src: "https://www.copenhagentourism.org/copenhagen-airport-to-city-center/" }
  ],
  sto: [
    { route: "ARN Arlanda → central Stockholm", price: "Fixed, max SEK 800 (1–4 people)", fixed: true, conf: "official", note: "Swedavia's maximum for the marked city zone (SEK 1,275 for 5–8 people); firms such as Taxi Stockholm quote fixed prices below this, which must be entered in the meter before you set off.", src: "https://swedavia.com/arlanda/taxi" }
  ],
  osl: [
    { route: "OSL Gardermoen → Oslo", price: "Fixed, from NOK 729", fixed: true, conf: "reported", note: "Oslo Taxi's fixed airport fares run NOK 729–1,249 depending on zone, time and group size (Dec 2024 list). The Flytoget train is far cheaper.", src: "https://www.oslotaxi.no/en/prices" }
  ],
  hel: [
    { route: "HEL Airport → city centre", price: "€37.90", fixed: true, conf: "reported", note: "Taksi Helsinki fixed price from the airport rank (lane 2) to postcodes 00100–00180 and 00220, for 1–4 people; not valid for app or advance bookings.", src: "https://www.taksihelsinki.fi/en/book-a-taxi/pricelist-from-the-airport-2/" }
  ],
  rek: [
    { route: "KEF Keflavík → Reykjavík", price: "About ISK 16,000–22,500", fixed: false, conf: "reported", note: "About 50 km. Hreyfill is reported to offer a fixed ISK 22,500 (1–4 people); the Flybus is about ISK 2,400.", src: "https://www.iceland-highlights.com/guide-to-taxis-in-iceland/" }
  ],
  zrh: [
    { route: "ZRH Airport → city centre", price: "Meter, about CHF 50–70", fixed: false, conf: "reported", note: "About 15–20 minutes. The train to Zürich HB takes about 12 minutes and costs about CHF 7.", src: "https://www.inyourpocket.com/switzerland/zurich/getting-around" }
  ],
  gva: [
    { route: "GVA Airport → city centre, right bank / Cornavin (zone C)", price: "Max CHF 50", fixed: true, conf: "official", note: "Official airport flat-rate cap; you pay the meter if it is lower.", src: "https://www.gva.ch/en/passengers/access-and-transport/taxis" },
    { route: "GVA Airport → left bank (zone D)", price: "Max CHF 60", fixed: true, conf: "official", note: "Zone A next to the airport is max CHF 25; zone B (international organisations) max CHF 35.", src: "https://www.gva.ch/en/passengers/access-and-transport/taxis" }
  ],
  fra: [
    { route: "FRA Airport → city centre / Hauptbahnhof", price: "Meter, about €35–45", fixed: false, conf: "reported", note: "About 12–15 km and 20 minutes; S-Bahn trains are much cheaper.", src: "https://www.taxirechner.de/flughafen/frankfurt/" }
  ],
  bru: [
    { route: "BRU Airport → city centre", price: "Meter, about €40–50", fixed: false, conf: "reported", note: "Airport taxis are licensed by Zaventem, not Brussels, and use the meter; add the night surcharge after 22:00.", src: "https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/getting-around/taxis" }
  ],
  svq: [
    { route: "SVQ Airport → city centre", price: "€24.98 day · €27.84 night/weekend", fixed: true, conf: "official", note: "Official fixed airport fare (2024 Junta resolution; day = Mon–Fri 07:00–21:00). Later updates may have raised it slightly.", src: "https://www.juntadeandalucia.es/boja/2024/50/BOJA24-050-00002-41285-01_00297790.pdf" }
  ],
  vlc: [
    { route: "VLC Airport (Manises) → city centre", price: "Meter, about €21–25", fixed: false, conf: "reported", note: "Includes the €5.40 airport supplement; trips from the airport have a €12.50 minimum.", src: "https://dogv.gva.es/datos/2025/12/30/pdf/2025_52522_es.pdf" }
  ],
  opo: [
    { route: "OPO Airport → city centre", price: "Meter, about €20–30", fixed: false, conf: "reported", note: "No flat rate; about 15–17 km. Many drivers take cash only.", src: "https://www.taxibambino.com/single-post/taxi-porto-a-price-and-booking-guide" }
  ],
  fnc: [
    { route: "FNC Airport → Funchal", price: "Meter, about €30 (€34 night)", fixed: false, conf: "reported", note: "About 20 minutes; rank taxis use the meter.", src: "https://www.welcomepickups.com/madeira/airport-to-city/" }
  ],
  mex: [
    { route: "MEX Airport → Centro Histórico", price: "About MX$360 (prepaid)", fixed: true, conf: "reported", note: "Buy a zone-priced ticket at an authorised-taxi booth inside the terminal; prices rose up to 30% in 2026 and some discounts are offered. Never take an unofficial cab.", src: "https://www.unotv.com/nacional/aicm-despliega-operativo-contra-uber-didi-revive-debate-tarifas-de-taxis-aeropuerto/" }
  ],
  cun: [
    { route: "CUN Airport → Hotel Zone", price: "About US$30–46", fixed: true, conf: "reported", note: "Airport taxis sell set prices at counters (higher further along the Hotel Zone); agree the price first. The ADO bus to downtown costs about MX$140.", src: "https://airconnect.live/es/airports/cancun-airport-taxi-cost" }
  ],
  rio: [
    { route: "GIG Galeão → Copacabana", price: "Meter, about R$90 (day)", fixed: false, conf: "reported", note: "About 22 km on the municipal meter; use the official cooperative counters, as touts have charged up to R$900.", src: "https://diariodorio.com/rio-de-janeiro/2026/10/10/mafia-dos-taxis-no-galeao-saiba-como-evitar-golpes-e-cobrancas-abusivas.html" }
  ],
  bue: [
    { route: "EZE Ezeiza → city centre", price: "Fixed prepaid fare (check at counter)", fixed: true, conf: "reported", note: "Taxi Ezeiza's official counter sells fixed fares including tolls; no current price was found (about ARS 23,000 in 2024, much higher now with inflation).", src: "https://www.argentina.travel/novedades/como-llegar-desde-el-aeropuerto-de-ezeiza-al-centro-de-buenos-aires" }
  ]
});
