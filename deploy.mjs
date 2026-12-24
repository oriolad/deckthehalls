// Deploys game/ to Cloudflare Pages.
//   node deploy.mjs            production: https://deck-the-halls.pages.dev
//   node deploy.mjs <branch>   preview:    https://<branch>.deck-the-halls.pages.dev
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const branch = process.argv[2] ?? 'main';

const { status, error } = spawnSync(
  'npx',
  ['wrangler', 'pages', 'deploy', 'game', '--project-name', 'deck-the-halls', '--branch', branch],
  { cwd: root, stdio: 'inherit' },
);
if (error) throw error;
process.exit(status ?? 1);
