// Pondlight Pairs — entry program (Node 22, standard library only).
// The game is the static site under game/; this program hands it in by
// copying game/ and screenshots/ into the output directory and writing
// dossier.json with the vendored make.fun library, so the judge reads
// exactly the files that were played and photographed.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import {
  chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync,
  statSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry must be complete before anything is copied: the playable page,
// at least one source module, and the screenshots the judge will see.
const required = [
  join(here, 'game', 'index.html'),
  join(here, 'game', 'src', 'game.js'),
  join(here, 'game', 'src', 'scenes.js'),
  join(here, 'screenshots'),
];
for (const path of required) {
  if (!existsSync(path)) {
    console.error(`main.ts: missing ${path}; the entry is incomplete`);
    process.exit(1);
  }
}
const shots = readdirSync(join(here, 'screenshots')).filter((n) => /\.(png|jpe?g)$/i.test(n));
if (shots.length < 3 || shots.length > 4) {
  console.error(`main.ts: screenshots/ holds ${shots.length} images; the entry needs 3 or 4`);
  process.exit(1);
}

// Clear only what is inside the output directory. The directory itself
// belongs to the grader and is never removed, renamed or re-permissioned.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Plain, readable permissions on everything this program created.
function normaliseModes(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      normaliseModes(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}
normaliseModes(join(out, 'game'));
normaliseModes(join(out, 'screenshots'));

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  chmodSync(join(out, 'dossier.json'), 0o644);
  const total = statSync(join(out, 'dossier.json')).size;
  console.log(`main.ts: handed in game/, ${shots.length} screenshots and dossier.json (${total} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
