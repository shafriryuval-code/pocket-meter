# Pocket Meter

A virtual taxi meter in your phone's browser. It detects the city you're in, loads that city's taxi tariff, and estimates the fare live from GPS distance and waiting time, so you can check what the cab's meter should show.

- **187 cities**, each tariff labelled *Official* or *Reported*, with a link to its source
- **Live meter**: distance, ride time, speed, waiting time; switches to Rate 2 automatically at night or on weekends where the city has one
- **Price a trip**: type a destination and get a light-traffic and heavy-traffic fare range
- **Airport fares**: fixed airport prices where they exist
- One-tap surcharges (airport, luggage, booking…) and a field for tolls and tips

> Fares are estimates. The cab's own meter is the legal fare.

## Download
**[⬇ pocket-meter.zip](https://github.com/shafriryuval-code/pocket-meter/raw/main/download/pocket-meter.zip)** (about 180 KB). It contains the app (`index.html`), this README and the source files.

## Use it

**Online:** https://pocket-meter.pages.dev

**Run your own copy:** the whole app is the single file `index.html`.

1. Download `index.html` (or the release zip).
2. Put it on any static web host that serves HTTPS, such as GitHub Pages, Cloudflare Pages or Netlify.
   - Phones only allow GPS on HTTPS pages, so opening the file straight from your phone's storage won't give you GPS.
3. Open the address on your phone and tap **Start ride** or **Find my city**. Allow location when asked.
4. Optional: use your browser's **Add to Home Screen** to open it like an app.

### Host it on GitHub Pages
In this repository: **Settings › Pages › Build and deployment › Deploy from a branch**, choose `main` and `/ (root)`, and save. A minute later it is live at `https://<your-user>.github.io/pocket-meter/`.

## What it uses online
- Place search: [Photon](https://photon.komoot.io) (OpenStreetMap data)
- Driving routes: the public [OSRM](https://project-osrm.org) demo server
- Fonts: Google Fonts

These are free public services meant for light use. For heavy use, switch to a paid or self-hosted service.

## Edit tariffs
The tariff data is in `source/tariffs.js` and `source/batches/*.js`. After editing, rebuild the single-file app:

```sh
cd source && ./build.sh    # writes dist/index.html
```

Fields are explained at the top of `tariffs.js`. Please include a source link for any change.

## Files
| Path | What it is |
|---|---|
| `index.html` | The complete app, ready to host |
| `source/meter.html` | Page layout and meter logic |
| `source/tariffs.js` | Tariffs and airport fares for the first cities |
| `source/batches/` | Tariffs for the other cities |
| `source/build.sh` | Combines the files above into `index.html` |
