# Compute Atlas

**[Open the interactive map](https://blaspie.github.io/compute-atlas/)**

An interactive, U.S.-focused map of selected major AI data centers, including operational, under-construction, and planned sites. The map, directory, filters, and CSV export share the December 13, 2026 snapshot in `dist/data/sites.js`.

The [December change log](CHANGELOG.md) lists 45 additions and 34 revisions, with sources and capacity changes.

The map opens over the U.S., and search and filters cover every region. Use **Fit world** to see all regions or the reset control to return to the starting view. The directory’s **All**, **Online**, **Building**, and **Planned** buttons set circle sizes, directory ranking, and the MW total. **All** shows the full buildout. The other views show sites with recorded MW for that phase. **Min. buildout MW** filters sites by their combined capacity across all phases in every view.

## Run locally

[Download the ZIP](https://github.com/Blaspie/compute-atlas/archive/refs/heads/main.zip) and extract it, or clone this repository. Open `dist/index.html` directly in your browser and keep the `dist` folder together. For an HTTP preview, run `python -m http.server 8080 --bind 127.0.0.1 --directory dist` from the project directory and open [the local map](http://127.0.0.1:8080).

## Update coverage

Changes to `dist/` on `main` automatically publish to [GitHub Pages](https://blaspie.github.io/compute-atlas/) through the [Pages workflow](.github/workflows/pages.yml).

Record one named site per entry, group its phases, and use approximate community-level coordinates. Use a public operator, developer, or government source to verify an AI use case and milestone. Mark a site operational when at least one AI phase is ready for customer use. Label modeled openings explicitly and give newer operator statements about commissioning priority over model dates. Mark construction when groundbreaking or physical work is confirmed. A public proposal with no verified physical work is planned. An optional scale figure must specify what it describes, such as operating IT load or proposed capacity. Keep an undated source's `date` as `null`.

Add capacity in `power.mw` with `operational`, `construction`, or `planned` values in megawatts. Record each phase once and explain its scope in `power.note`, including when a figure covers the whole facility. Use `power.url` when the capacity comes from a separate source. Set `power.estimate` to a label when all values on the record are estimates or projections. Leave phases blank when their power or scope is unknown.

Circle area is directly proportional to the combined MW. Diameter in pixels is `18 * sqrt(MW / 1000)`, with a separate pointer target for small circles. The outline shows each phase’s share. A dashed diamond marks missing capacity.

For GPU-based estimates, multiply the physical GPU count by rated server or rack kW per GPU and 1.14 for other IT equipment, then divide by 1,000 for MW. Use a published count for the site and phase and record the hardware assumptions. The estimates describe peak IT capacity. H100-equivalents describe compute performance. [Epoch AI methodology](https://epoch.ai/data/data-centers-documentation/methodology), [GB300 rack specifications](https://www.supermicro.com/en/products/rack/srs-gb300-nvl72), [DGX B200 specifications](https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html), [RTX PRO server GPU specifications](https://www.nvidia.com/en-us/data-center/rtx-pro-6000-blackwell-server-edition/).

Selected campus estimates are adapted from Epoch AI under the Creative Commons Attribution license, accessed November 5–6 and December 13, 2026. Keep the site's reported capacity when it covers the same scope. An Epoch buildout projection includes current capacity, so use the increase for later phases. Add separate expansions when the sources establish that they fall outside the modeled buildout. [Epoch AI, AI data centers](https://epoch.ai/data/data-centers-documentation).

The basemap uses [Natural Earth](https://www.naturalearthdata.com/) 1:50m public-domain geography with unused metadata removed. Leaflet 1.9.4, Leaflet.markercluster 1.5.3, and the Manrope and IBM Plex Mono fonts are bundled with their licenses in `dist/vendor/`.
