// Japan in Numbers — router and interactions.
//
// Hash routes only (no server, no network): #/ , #/population,
// #/economy, #/regions, #/prices, #/about. After a view is inserted,
// its canvases are drawn from the same data the tables show. The
// Regions page keeps its own state (search text, region, sort) in this
// module and re-renders only its table body.

import { NAV, VIEWS } from './views.js';
import { PREFECTURES, PYRAMID, SERIES, SECTORS, density, fmt } from './data.js';
import { drawBars, drawDonut, drawLine, drawPyramid } from './charts.js';

const app = document.getElementById('view');
const nav = document.getElementById('nav');

function route() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  const view = VIEWS[path] || VIEWS['/'];
  const current = VIEWS[path] ? path : '/';
  nav.innerHTML = NAV.map(
    ([p, label]) =>
      `<a href="#${p}"${p === current ? ' aria-current="page"' : ''}>${label}</a>`,
  ).join('');
  app.innerHTML = view();
  drawFor(current);
  window.scrollTo(0, 0);
}

function drawFor(path) {
  const byId = (id) => document.getElementById(id);
  if (path === '/') {
    drawBars(byId('cv-gdp'), SERIES.years, SERIES.gdpTrillionUsd, { unit: '$ trillion', height: 170 });
    drawLine(byId('cv-pop'), SERIES.years, SERIES.populationMillion, { color: '#1f6fb2', unit: 'million', height: 170 });
  } else if (path === '/population') {
    drawPyramid(byId('cv-pyramid'), PYRAMID, { height: 360 });
  } else if (path === '/economy') {
    drawDonut(byId('cv-sectors'), SECTORS, { height: 220 });
    drawLine(byId('cv-unemp'), SERIES.years, SERIES.unemploymentPct, { color: '#0f766e', unit: '%', height: 200 });
  } else if (path === '/prices') {
    drawLine(byId('cv-cpi'), SERIES.years, SERIES.cpiYoYPct, { unit: '% change', height: 200 });
    drawLine(byId('cv-fert'), SERIES.years, SERIES.fertilityRate, { color: '#1f6fb2', unit: 'children per woman', height: 200, decimals: 2 });
  } else if (path === '/regions') {
    initRegions();
  }
}

// --- Regions explorer -------------------------------------------------

const state = { q: '', region: '', sort: 'population' };

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = PREFECTURES.filter(
    (p) =>
      (!state.region || p.region === state.region) &&
      (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.jp.includes(state.q.trim())),
  );
  const by = {
    population: (a, b) => b.population - a.population,
    density: (a, b) => density(b) - density(a),
    area: (a, b) => b.areaKm2 - a.areaKm2,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return list.sort(by[state.sort]);
}

function renderPrefTable() {
  const body = document.getElementById('pref-body');
  const count = document.getElementById('count');
  const list = filtered();
  body.innerHTML = list
    .map(
      (p) =>
        `<tr data-name="${p.name}" tabindex="0"><td><strong>${p.name}</strong> <span class="jp">${p.jp}</span></td><td>${p.capital}</td><td>${p.region}</td><td>${fmt(p.population * 1000)}</td><td>${fmt(p.areaKm2)}</td><td>${fmt(density(p))}</td></tr>`,
    )
    .join('');
  count.textContent = `${list.length} of 47 prefectures shown.`;
  body.querySelectorAll('tr').forEach((tr) => {
    tr.addEventListener('click', () => showDetail(tr.dataset.name));
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') showDetail(tr.dataset.name);
    });
  });
}

function showDetail(name) {
  const p = PREFECTURES.find((x) => x.name === name);
  if (!p) return;
  const share = ((p.population * 1000) / 124_090_000) * 100;
  const box = document.getElementById('detail');
  document.getElementById('detail-name').textContent = `${p.name} ${p.jp}`;
  document.getElementById('detail-body').innerHTML =
    `Capital <strong>${p.capital}</strong>, ${p.region} region. Population <strong>${fmt(p.population * 1000)}</strong> ` +
    `(${share.toFixed(2)}% of Japan), area <strong>${fmt(p.areaKm2)} km²</strong>, density ` +
    `<strong>${fmt(density(p))} people per km²</strong>. ` +
    (density(p) > 1000
      ? 'One of Japan’s densest prefectures — an urban, metropolitan prefecture.'
      : density(p) < 200
        ? 'A spacious, rural prefecture — most of its land is mountains or farmland.'
        : 'A mid-density prefecture, mixing cities with countryside.');
  box.hidden = false;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function initRegions() {
  const q = document.getElementById('q');
  const region = document.getElementById('region');
  const sort = document.getElementById('sort');
  q.addEventListener('input', () => {
    state.q = q.value;
    renderPrefTable();
  });
  region.addEventListener('change', () => {
    state.region = region.value;
    renderPrefTable();
  });
  sort.addEventListener('change', () => {
    state.sort = sort.value;
    renderPrefTable();
  });
  renderPrefTable();
}

window.addEventListener('hashchange', route);
window.addEventListener('resize', () => {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  drawFor(hash.split('?')[0]);
});
route();
