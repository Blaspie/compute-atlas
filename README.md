# Compute Atlas

An interactive, U.S.-focused map of selected major AI data centers, including operational, under-construction, and planned sites. The map, directory, filters, and CSV export share the November 2026 snapshot in `dist/data/sites.js`.

The map opens over the U.S., and search and filters cover every region. Use **Fit world** to see all regions or the reset control to return to the starting view.

## Run locally

Open `dist/index.html` directly in your browser and keep the `dist` folder together. For an HTTP preview, run `python -m http.server 8080 --bind 127.0.0.1 --directory dist` from the project directory and open [the local map](http://127.0.0.1:8080).

## Update coverage

Record one named site per entry, group its phases, and use approximate community-level coordinates. Use a public operator, developer, or government source to verify an AI use case and milestone. Mark a site operational only once at least one phase designed for AI is in service; mark construction when groundbreaking or physical work is confirmed. A public proposal with no verified physical work is planned. An optional scale figure must specify what it describes, such as operating IT load or proposed capacity. Keep an undated source's `date` as `null`.

Add sourced capacity in `power.mw` with `operational`, `construction`, or `planned` values in megawatts. Record each phase once and explain what its figure measures in `power.note`. Use `power.url` when the capacity comes from a separate source. Leave undocumented phases blank, including when a figure covers multiple campuses without a site-by-site breakdown. Circle area above the 20-pixel minimum diameter is proportional to the combined documented capacity. The outline shows each phase’s share, and a dashed ring marks missing capacity.

The basemap uses [Natural Earth](https://www.naturalearthdata.com/) 1:50m public-domain geography with unused metadata removed. Leaflet 1.9.4, Leaflet.markercluster 1.5.3, and the Manrope and IBM Plex Mono fonts are bundled with their licenses in `dist/vendor/`.
