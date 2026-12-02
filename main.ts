// Copy the offline game and its screenshots, then build the make.fun dossier with the scorer's caps.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const screenshots = join(root, 'screenshots');
const expectedScreenshots = [
  '1-cover.jpg',
  '2-plan-plant.jpg',
  '3-storm-day.jpg',
  '4-fullmoon-market.jpg',
];
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (!existsSync(screenshots)) throw new Error('Required screenshots directory is missing.');
const actualScreenshots = readdirSync(screenshots).sort();
if (actualScreenshots.join('|') !== expectedScreenshots.join('|')) {
  throw new Error('Screenshots must contain the four required scene files only.');
}
cpSync(screenshots, join(out, 'screenshots'), { recursive: true });
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps), 'utf8');
