"use strict";

const $ = (id) => document.getElementById(id);
const filters = [...document.querySelectorAll("[data-filter]")];
const list = $("site-list");
const search = $("search");
const minPower = $("min-power");
const phaseSelect = $("capacity-phase");
const detail = $("site-detail");
const method = $("methodology");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const snapshotDate = "2026-11-05";
const statuses = {
  operational: { label: "Operational", color: "#76ebbd" },
  construction: { label: "Under construction", color: "#f6b869" },
  planned: { label: "Planned", color: "#aba5ff" },
};
const powerStages = Object.keys(statuses);
const powerMetrics = { all: "total MW", operational: "operating MW", construction: "MW under construction", planned: "planned MW" };
const powerFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const formatMw = (mw, approximate = false) => (approximate ? "≈" : "") + powerFormat.format(mw) + " MW";
const bounds = {
  us: [[24, -125], [50.5, -66]],
  world: [[-49, -172], [72, 177]],
};
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const normal = (value) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

let sites = [];
let status = "all";
let selected = null;
let returnFocus = null;
let map;
let clusters;
let visible = [];
const markers = new Map();
const rows = new Map();

function statusMark(key) {
  const mark = document.createElement("i");
  mark.className = "status-mark " + key;
  mark.setAttribute("aria-hidden", "true");
  return mark;
}

function addLabel(pane, text, lat, lon, kind = "") {
  return L.marker([lat, lon], {
    pane, interactive: false, keyboard: false,
    icon: L.divIcon({
      className: "geo-label " + kind,
      html: text, iconSize: [110, 14], iconAnchor: [55, 7],
    }),
  });
}

function atlasLabels() {
  const states = [
    ["WA", 47.4, -120.8], ["OR", 43.95, -120.25], ["CA", 36.9, -119.65], ["NV", 39.45, -116.65],
    ["ID", 44.5, -114.5], ["MT", 46.9, -110.6], ["WY", 43.1, -107.45], ["UT", 39.65, -111.8],
    ["AZ", 34.45, -111.8], ["CO", 38.9, -105.7], ["NM", 34.6, -106], ["ND", 47.42, -100.3],
    ["SD", 44.45, -100.3], ["NE", 41.7, -99.9], ["KS", 38.48, -98.3], ["OK", 35.55, -97.55],
    ["TX", 30.75, -99.5], ["MN", 46.35, -94.4], ["IA", 42.05, -93.5], ["MO", 38.45, -92.4],
    ["AR", 34.9, -92.45], ["LA", 31.05, -92.3], ["WI", 44.6, -90.2], ["IL", 40.04, -89.1],
    ["MI", 44.1, -84.8], ["IN", 40.4, -86.6], ["OH", 40.45, -82.6], ["KY", 37.4, -85.15],
    ["TN", 35.75, -86.1], ["MS", 32.5, -89.7], ["AL", 32.55, -86.6], ["GA", 32.75, -83.5],
    ["FL", 27.5, -81.6], ["SC", 33.8, -80.75], ["NC", 35.4, -79.7], ["VA", 37.36, -79.15],
    ["WV", 38.62, -80.75], ["PA", 41.1, -77.85], ["NY", 43.2, -75.4], ["ME", 45.25, -69.1],
  ];
  const nations = [
    ["CANADA", 51.2, -105], ["MEXICO", 24, -102], ["BRAZIL", -11, -52], ["U.K.", 56, -3.2],
    ["FRANCE", 46.4, 1.5], ["GERMANY", 51, 10.6], ["NORWAY", 62.9, 9.5], ["FINLAND", 63.5, 26],
    ["INDIA", 22, 80], ["CHINA", 35, 101], ["JAPAN", 37.8, 140.5], ["AUSTRALIA", -24.5, 134],
    ["SOUTH AFRICA", -29, 24], ["SAUDI ARABIA", 22.4, 45], ["INDONESIA", -4.2, 119],
  ];
  const oceans = [
    ["PACIFIC OCEAN", 31.2, -122.7], ["ATLANTIC OCEAN", 33.4, -70.2],
    ["GULF OF MEXICO", 24.9, -90.4],
  ];
  const continents = [
    ["NORTH AMERICA", 48, -109], ["SOUTH AMERICA", -15, -61], ["EUROPE", 49, 29],
    ["AFRICA", 5, 22], ["ASIA", 43, 91], ["OCEANIA", -23.5, 134],
  ];
  const globeOceans = [
    ["PACIFIC OCEAN", 6, -146], ["ATLANTIC OCEAN", 3, -33], ["INDIAN OCEAN", -22, 75],
  ];
  const regional = L.layerGroup([
    ...states.map(([text, lat, lon]) => addLabel("atlas-label", text, lat, lon)),
    ...nations.map(([text, lat, lon]) => addLabel("atlas-label", text, lat, lon, "nation")),
    ...oceans.map(([text, lat, lon]) => addLabel("atlas-label", text, lat, lon, "ocean")),
  ]);
  const global = L.layerGroup([
    ...continents.map(([text, lat, lon]) => addLabel("atlas-label", text, lat, lon, "continent")),
    ...globeOceans.map(([text, lat, lon]) => addLabel("atlas-label", text, lat, lon, "ocean")),
  ]);
  function updateLabels() {
    const zoomed = map.getZoom() >= 3.5;
    map.removeLayer(zoomed ? global : regional).addLayer(zoomed ? regional : global);
  }
  map.on("zoomend", updateLabels);
  updateLabels();
}

function summarizePower(members, phase = "all") {
  const stages = phase === "all" ? powerStages : [phase];
  const mw = { operational: 0, construction: 0, planned: 0 };
  const estimatedStages = new Set();
  let available = 0;
  let estimated = 0;
  for (const site of members) {
    const power = site.power;
    if (!power || (phase !== "all" && !power.mw[phase])) continue;
    available++;
    if (power.estimate) estimated++;
    for (const stage of stages) {
      const value = power.mw[stage] ?? 0;
      mw[stage] += value;
      if (value && power.estimate) estimatedStages.add(stage);
    }
  }
  return { mw, total: mw.operational + mw.construction + mw.planned, available, estimated, estimatedStages, count: members.length };
}

function describePower(total, estimated) {
  if (!total) return "MW unavailable";
  const phase = phaseSelect.value;
  const scope = phase === "all" ? "total" : statuses[phase].label.toLowerCase();
  return formatMw(total, estimated) + " " + scope;
}

function powerIcon(power, site) {
  const size = 18 * Math.sqrt(power.total / 1000);
  // Keep the pointer target large enough to use even when the circle is tiny.
  const hitSize = Math.max(24, size);
  const ring = document.createElement("div");
  ring.className = "power-unknown";
  if (power.total) {
    ring.className = "power-ring";
    ring.style.width = ring.style.height = size + "px";
    let cumulativeMw = 0;
    const segments = [];
    for (const stage of powerStages) {
      if (!power.mw[stage]) continue;
      const start = cumulativeMw / power.total * 100;
      cumulativeMw += power.mw[stage];
      const end = cumulativeMw / power.total * 100;
      segments.push(statuses[stage].color + " " + start + "% " + end + "%");
    }
    ring.style.background = "conic-gradient(" + segments.join(", ") + ")";
    const center = document.createElement("span");
    center.className = "power-center";
    if (site && size >= 14) center.append(statusMark(site.status));
    if (!site && size >= 24) center.textContent = power.count;
    ring.append(center);
  }
  return L.divIcon({
    className: site ? "site-marker " + site.status : "cluster-marker",
    html: ring, iconSize: [hitSize, hitSize],
  });
}

function powerStageList(power) {
  const breakdown = document.createElement("div");
  breakdown.className = "power-stages";
  for (const stage of powerStages) {
    if (!power.mw[stage]) continue;
    const item = document.createElement("span");
    item.append(statusMark(stage), statuses[stage].label + " " + formatMw(power.mw[stage], power.estimatedStages.has(stage)));
    breakdown.append(item);
  }
  return breakdown;
}

function powerTooltip(title, subtitle, power) {
  const content = document.createElement("div");
  const heading = document.createElement("strong");
  heading.textContent = title;
  content.append(heading);
  if (subtitle) {
    const subheading = document.createElement("span");
    subheading.className = "tooltip-subtitle";
    subheading.textContent = subtitle;
    content.append(subheading);
  }
  if (power.total) content.append(powerStageList(power));
  return content;
}

function clusterIcon(cluster) {
  const members = cluster.getAllChildMarkers().map((marker) => marker.options.atlasSite);
  const power = summarizePower(members, phaseSelect.value);
  const icon = powerIcon(power);
  const title = power.count + " sites · " + describePower(power.total, power.estimated);
  const coverage = power.available + " of " + power.count + " sites with MW" + (power.estimated ? " · " + power.estimated + " estimated" : "");
  cluster.options.siteLabel = "Explore " + title + ". " + coverage;
  cluster.getElement()?.setAttribute("aria-label", cluster.options.siteLabel);
  cluster.options.tooltipAnchor = [0, -icon.options.iconSize[0] / 2];
  cluster.options.atlasClusterTooltip = powerTooltip(title, coverage, power);
  cluster.setTooltipContent(cluster.options.atlasClusterTooltip);
  return icon;
}

function fitView(viewBounds) {
  if (!map) return;
  map.fitBounds(viewBounds, {
    paddingTopLeft: [12, 20], paddingBottomRight: [12, 14], animate: false,
  });
}

function buildMap() {
  if (!window.L?.markerClusterGroup) throw new Error("Map library unavailable");
  map = L.map("map", {
    // MarkerCluster's root uses an integer minimum zoom.
    zoomControl: false, attributionControl: true, minZoom: 0, maxZoom: 10,
    zoomSnap: 0.25, zoomDelta: 0.75, scrollWheelZoom: true,
    preferCanvas: true, zoomAnimation: !reduceMotion.matches,
    maxBounds: [[-82, -201], [83, 201]], maxBoundsViscosity: 0.65,
  });
  for (const [name, index] of [["atlas-land", 220], ["atlas-grid", 235], ["atlas-lines", 250], ["atlas-water", 260], ["atlas-label", 390]]) {
    const pane = map.createPane(name);
    pane.style.zIndex = index;
    pane.style.pointerEvents = "none";
    pane.setAttribute("aria-hidden", "true");
  }
  map.attributionControl.setPrefix(false).addAttribution('<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> · <a href="https://leafletjs.com/" target="_blank" rel="noopener">Leaflet</a>');
  L.control.scale({ position: "bottomright", maxWidth: 86, imperial: false }).addTo(map);
  clusters = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: (zoom) => zoom <= 2 ? 44 : 32, animate: !reduceMotion.matches,
    spiderfyDistanceMultiplier: 1.15, iconCreateFunction: clusterIcon,
  }).addTo(map);
  clusters.on("clusterclick", (event) => {
    if (selected) clearSelection();
    // Zoom and spiderfy behavior is supplied by Leaflet.markercluster.
  });
  map.on("layeradd", ({ layer }) => {
    const el = layer.getElement?.();
    if (!el) return;
    if (layer.options?.siteLabel) el.setAttribute("aria-label", layer.options.siteLabel);
    if (layer.options?.atlasClusterTooltip) {
      layer.unbindTooltip().bindTooltip(layer.options.atlasClusterTooltip, { direction: "top", offset: [0, -5] });
    }
  });
  map.on("zoomend", () => {
    $("zoom-in").disabled = map.getZoom() >= map.getMaxZoom();
    $("zoom-out").disabled = map.getZoom() <= map.getMinZoom();
  });
  map.on("click", () => clearSelection());
  fitView(bounds.us);
  new ResizeObserver(() => map.invalidateSize({ pan: false })).observe($("map"));
  atlasLabels();

  const graticule = [];
  for (let lon = -180; lon <= 180; lon += 10) graticule.push([[-80, lon], [81, lon]]);
  for (let lat = -70; lat <= 80; lat += 10) graticule.push([[lat, -180], [lat, 180]]);
  L.polyline(graticule, {
    pane: "atlas-grid", interactive: false, color: "#86a7be", opacity: 0.13, weight: 0.7, dashArray: "2 5",
  }).addTo(map);

  const layers = [
    ["countries", "atlas-land", { color: "#4e677d", weight: 0.8, opacity: 0.75, fillColor: "#1d2e40", fillOpacity: 1 }],
    ["borders", "atlas-lines", { color: "#4d657b", weight: 0.8, opacity: 0.74 }],
    ["rivers", "atlas-lines", { color: "#405a6e", weight: 0.55, opacity: 0.52 }],
    ["lakes", "atlas-water", { color: "#4f677b", weight: 0.62, opacity: 0.66, fillColor: "#122030", fillOpacity: 1 }],
  ];
  const basemap = window.atlasBasemap;
  if (!basemap?.countries) throw new Error("Basemap data unavailable");
  for (const [name, pane, style] of layers) {
    L.geoJSON(basemap[name], { pane, interactive: false, style }).addTo(map);
  }
}

function makeMarker(site) {
  const marker = L.marker(site.coords, { atlasSite: site, riseOnHover: true, bubblingMouseEvents: false });
  marker.on("click", () => showSite(site, false));
  updateMarkerPower(marker);
  return marker;
}

function updateMarkerPower(marker) {
  const site = marker.options.atlasSite;
  const power = summarizePower([site], phaseSelect.value);
  const icon = powerIcon(power, site);
  const powerLabel = describePower(power.total, power.estimated);
  const basis = site.power?.estimate;
  marker.options.siteLabel = [site.name, site.operator, statuses[site.status].label, powerLabel, basis].filter(Boolean).join(", ");
  marker.setIcon(icon);
  const element = marker.getElement();
  element?.setAttribute("aria-label", marker.options.siteLabel);
  element?.classList.toggle("active", selected?.id === site.id);
  marker.unbindTooltip().bindTooltip(powerTooltip(site.name, [site.operator, powerLabel, basis].filter(Boolean).join(" · "), power), {
    direction: "top", offset: [0, -icon.options.iconSize[0] / 2 - 5],
  });
}

function makeRow(site, totalMw) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  const power = totalMw ? formatMw(totalMw, site.power?.estimate) : "—";
  button.type = "button";
  button.className = "site-row " + site.status;
  button.setAttribute("aria-controls", "site-detail");
  button.setAttribute("aria-expanded", String(selected?.id === site.id));
  button.setAttribute("aria-label", [site.name, site.place, site.operator, statuses[site.status].label,
    describePower(totalMw, site.power?.estimate), site.power?.estimate].filter(Boolean).join(", "));
  button.innerHTML = `
    <span class="row-marker" aria-hidden="true"></span>
    <span class="row-copy">
      <span class="row-title"></span>
      <span class="row-operator"></span>
      <span class="row-meta"><span class="row-place"></span><span class="row-power"></span></span>
    </span>
    <svg class="icon" aria-hidden="true"><use href="#icon-chevron"/></svg>`;
  button.querySelector(".row-marker").append(statusMark(site.status));
  button.querySelector(".row-title").textContent = site.name;
  button.querySelector(".row-operator").textContent = site.operator;
  button.querySelector(".row-place").textContent = site.place;
  button.querySelector(".row-power").textContent = power;
  button.addEventListener("click", () => showSite(site, true));
  item.append(button);
  rows.set(site.id, button);
  return item;
}

function syncMarkers() {
  if (!clusters) return;
  clusters.clearLayers();
  clusters.addLayers(visible.filter((site) => selected?.id !== site.id).map((site) => markers.get(site.id)));
}

function clearSelection(restore = false) {
  if (!selected) return;
  const old = selected;
  selected = null;
  rows.get(old.id)?.setAttribute("aria-expanded", "false");
  if (map) {
    const marker = markers.get(old.id);
    marker.getElement()?.classList.remove("active");
    map.removeLayer(marker);
    marker.setZIndexOffset(0);
    if (visible.includes(old)) clusters.addLayer(marker);
  }
  detail.hidden = true;
  $("map-legend").hidden = false;
  if (restore) {
    const target = returnFocus?.isConnected ? returnFocus : rows.get(old.id);
    target?.focus();
  }
  returnFocus = null;
}

function positionSite(site, zoom, center) {
  const size = map.getSize();
  const markerPoint = map.latLngToContainerPoint(site.coords);
  const covered = markerPoint.x < detail.offsetLeft + detail.offsetWidth + 17 && markerPoint.y > detail.offsetTop - 18;
  if (!center && !covered) return;
  const target = size.x < 620
    ? [size.x * 0.5, Math.max(66, detail.offsetTop * 0.53)]
    : [size.x * 0.63, size.y * 0.46];
  const next = map.project(site.coords, zoom).add([size.x / 2 - target[0], size.y / 2 - target[1]]);
  map.setView(map.unproject(next, zoom), zoom, { animate: false });
}

function showSite(site, fromDirectory) {
  if (selected?.id !== site.id) {
    clearSelection();
    selected = site;
    const row = rows.get(site.id);
    if (fromDirectory) returnFocus = row;
    row?.setAttribute("aria-expanded", "true");
    if (!fromDirectory && row) {
      const rowBox = row.getBoundingClientRect();
      const listBox = list.getBoundingClientRect();
      if (rowBox.top < listBox.top) list.scrollTop += rowBox.top - listBox.top;
      else if (rowBox.bottom > listBox.bottom) list.scrollTop += rowBox.bottom - listBox.bottom;
    }
    if (map) {
      const marker = markers.get(site.id);
      marker.closeTooltip();
      clusters.removeLayer(marker);
      marker.setLatLng(site.coords).setZIndexOffset(900).addTo(map);
      marker.getElement()?.classList.add("active");
      if (!fromDirectory) returnFocus = marker.getElement();
    }
  }

  const state = $("detail-status");
  state.className = "detail-status " + site.status;
  state.replaceChildren(statusMark(site.status), statuses[site.status].label);
  $("detail-title").textContent = site.name;
  $("detail-operator").textContent = site.operator;
  $("detail-location").textContent = site.country === "United States" ? site.place : site.place + " · " + site.country;
  $("detail-description").textContent = site.description;
  $("detail-spec").hidden = !site.scale || (!!site.power && !site.power.estimate && /[GM]W\b/.test(site.scale.value));
  if (site.scale) {
    $("detail-spec-name").textContent = site.scale.label;
    $("detail-spec-value").textContent = site.scale.value;
  }
  $("detail-source").href = site.source.url;
  $("detail-source").setAttribute("aria-label", "View " + site.source.publisher + " source for " + site.name);
  $("detail-date").dateTime = site.source.date ?? snapshotDate;
  $("detail-date").textContent = (site.source.date ? "" : "Checked ") + dateFormat.format(new Date(site.source.date ?? snapshotDate));
  const power = summarizePower([site]);
  $("detail-power-label").textContent = site.power?.estimate ?? (site.power ? "Reported capacity" : "Power capacity");
  $("detail-power-total").textContent = power.total ? formatMw(power.total, power.estimated) : "Unavailable";
  $("detail-power-stages").replaceChildren(powerStageList(power));
  $("detail-power-note").textContent = site.power?.note ?? "";
  $("detail-power-note").hidden = !site.power?.note;
  const powerSource = $("detail-power-source");
  powerSource.hidden = !site.power?.url || site.power.url === site.source.url;
  if (!powerSource.hidden) powerSource.href = site.power.url;
  $("map-legend").hidden = true;
  detail.hidden = false;

  if (map) {
    const zoom = fromDirectory ? Math.max(map.getZoom(), 5.5) : map.getZoom();
    positionSite(site, zoom, fromDirectory);
  }
  if (fromDirectory && matchMedia("(max-width: 840px)").matches) {
    detail.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "instant" : "smooth" });
  }
  $("detail-title").focus({ preventScroll: true });
}

function renderResults() {
  const terms = normal(search.value.trim()).split(/\s+/).filter(Boolean);
  const phase = phaseSelect.value;
  const minimum = Math.max(0, minPower.valueAsNumber || 0);
  visible = sites.filter((site) =>
    (status === "all" || site.status === status)
    && (phase === "all" || site.power?.mw[phase] > 0)
    && terms.every((term) => site.search.includes(term))
    && (!minimum || summarizePower([site]).total >= minimum),
  );
  if (selected && !visible.includes(selected)) clearSelection();
  const ranked = visible.map((site) => ({ site, totalMw: summarizePower([site], phase).total }));
  ranked.sort((a, b) => b.totalMw - a.totalMw || a.site.name.localeCompare(b.site.name));
  rows.clear();
  list.replaceChildren(...ranked.map(({ site, totalMw }) => makeRow(site, totalMw)));
  list.scrollTop = 0;
  list.hidden = visible.length === 0;
  $("empty-state").hidden = visible.length !== 0;
  const power = summarizePower(visible, phase);
  const count = visible.length + (visible.length === 1 ? " site" : " sites");
  const total = power.available || !visible.length ? formatMw(power.total, power.estimated) : "MW unavailable";
  $("result-count").textContent = count + " · " + total;
  $("directory-order").textContent = "Highest " + powerMetrics[phase] + " first";
  $("legend-metric").textContent = "Area by " + powerMetrics[phase];
  $("legend-stages").hidden = phase !== "all";
  $("legend-unavailable").hidden = phase !== "all";
  $("legend-coverage").textContent = (power.available - power.estimated) + " reported · " + power.estimated + " estimated";
  filters.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === status)));
  syncMarkers();
}

function changePowerPhase() {
  markers.forEach(updateMarkerPower);
  renderResults();
}

function exportCsv() {
  const headers = ["Site", "Operator or project partners", "Place", "Country", "Status", "Latitude (approx.)",
    "Longitude (approx.)", "Published scale", "Scale type", "Description", "Source", "Source date", "Date checked", "Source URL",
    "Operational MW", "Under construction MW", "Planned MW", "Power basis", "Power notes", "Power source URL"];
  const records = sites.map((s) => [s.name, s.operator, s.place, s.country, statuses[s.status].label,
    ...s.coords, s.scale?.value, s.scale?.label, s.description, s.source.publisher, s.source.date, snapshotDate, s.source.url,
    ...powerStages.map((stage) => s.power?.mw[stage]), s.power && (s.power.estimate ?? "Reported"), s.power?.note, s.power && (s.power.url ?? s.source.url)]);
  const csv = [headers, ...records].map((row) => row.map((value) => '"' + String(value ?? "").replaceAll('"', '""') + '"').join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "compute-atlas-2026-11.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

$("fit-world").addEventListener("click", () => {
  clearSelection();
  fitView(bounds.world);
});
filters.forEach((button) => button.addEventListener("click", () => {
  status = button.dataset.filter;
  renderResults();
}));
search.addEventListener("input", renderResults);
minPower.addEventListener("input", renderResults);
phaseSelect.addEventListener("change", changePowerPhase);
$("zoom-in").addEventListener("click", () => map?.zoomIn());
$("zoom-out").addEventListener("click", () => map?.zoomOut());
$("reset-view").addEventListener("click", () => {
  clearSelection();
  fitView(bounds.us);
});
$("close-detail").addEventListener("click", () => clearSelection(true));
$("clear-filters").addEventListener("click", () => {
  status = "all";
  search.value = "";
  minPower.value = "";
  phaseSelect.value = "all";
  changePowerPhase();
  search.focus();
});
document.querySelectorAll("[data-method]").forEach((button) => button.addEventListener("click", () => method.showModal()));
method.addEventListener("click", (event) => {
  if (event.target === method) method.close();
});
$("download").addEventListener("click", exportCsv);
$("download").disabled = true;
document.addEventListener("keydown", (event) => {
  if (method.open || event.defaultPrevented) return;
  if (event.key === "Escape" && selected) clearSelection(true);
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !event.target.closest("input, textarea, select, [contenteditable]")) {
    event.preventDefault();
    search.focus();
  }
});

function start() {
  try {
    buildMap();
  } catch (error) {
    $("map-notice").textContent = "Basemap unavailable. You can still browse the site directory.";
    $("map-notice").hidden = false;
    console.error(error);
  }
  try {
    if (!Array.isArray(window.atlasSites)) throw new Error("Site data unavailable");
    sites = window.atlasSites;
    for (const site of sites) {
      site.search = normal([site.name, site.operator, site.place, site.country, site.aliases ?? ""].join(" "));
      if (map) markers.set(site.id, makeMarker(site));
    }
    $("stat-total").textContent = sites.length;
    $("stat-us").textContent = sites.filter((site) => site.country === "United States").length;
    $("stat-countries").textContent = new Set(sites.map((site) => site.country)).size;
    $("download").disabled = false;
    renderResults();
  } catch (error) {
    $("empty-state").querySelector("p").textContent = "Site data unavailable";
    $("empty-state").querySelector("span").textContent = "Reload the page to try again.";
    $("clear-filters").hidden = true;
    $("empty-state").hidden = false;
    list.hidden = true;
    console.error(error);
  }
}
start();
