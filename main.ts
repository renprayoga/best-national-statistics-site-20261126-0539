// Japan in Numbers — best-national-statistics-site-20261126-0539 entry
// (Node 22, standard library only).
//
// The site is this directory's app/ folder: plain static files a desktop
// browser loads offline (app/index.html plus its ES modules, hand-drawn
// canvas charts, no library, no network request). This program hands it
// in: it checks that the site and the screenshots are actually there,
// copies both into the output directory, and writes /output/dossier.json
// — the summary the judge reads — with the vendored make.fun library.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function mustExist(path, what) {
  if (!existsSync(path)) throw new Error(`${what} is missing — the entry ships no ${what}`);
}

function checkScreenshots(dir) {
  const shots = readdirSync(dir)
    .filter((f) => !f.startsWith('.') && /\.(png|jpe?g)$/i.test(f))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
  }
  for (const shot of shots) {
    const bytes = statSync(join(dir, shot)).size;
    if (bytes > 262144) throw new Error(`screenshots/${shot} is ${bytes} bytes — over the 256 KiB cap`);
  }
  return shots;
}

mustExist(join(here, 'app', 'index.html'), 'app/index.html');
mustExist(join(here, 'app', 'data.js'), 'app/data.js');
mustExist(join(here, 'app', 'views.js'), 'app/views.js');
mustExist(join(here, 'app', 'charts.js'), 'app/charts.js');
mustExist(join(here, 'app', 'main.js'), 'app/main.js');
mustExist(join(here, 'screenshots'), 'screenshots/');
const shots = checkScreenshots(join(here, 'screenshots'));

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more
// than 4 screenshots or one over 256 KiB; more than 993 files and
// directories in app/ or 16 MiB of app files: app/ counts beside
// /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`Japan in Numbers handed in: ${shots.length} screenshots (${shots.join(', ')}) -> ${out}`);
