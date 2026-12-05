// WORDWARDEN — Siege of the Dawn Gate: the hand-in program.
// The game itself is the static page in game/ (plain files a desktop browser
// loads offline). This program hands it in the make.fun way: it copies game/
// and screenshots/ from beside this file into the output directory and writes
// dossier.json there with the vendored dossier library
// (vendor/makefun-game.ts, copied unchanged from the kit), so the gate can
// rebuild the same dossier from the same files and compare byte for byte.
// Node 22, standard library only. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps of the house gate (reference/gate.json), as the starter's hand-in
// names them: at most 4 screenshots of 256 KiB, at most 993 files and 48 MiB
// under game/, no game/ path over 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output from the entrant, so a local run is where
  // a refusal is read: say what the library refused and fail the run.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
