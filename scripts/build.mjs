// Builds the Tina admin (at /admin) when Tina Cloud credentials are set,
// then builds the Astro site. Without credentials the site still builds,
// just without the editor, so previews never break.
import { execSync } from 'node:child_process';

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

if (process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  run('npx tinacms build');
} else {
  console.warn('[build] TINA_CLIENT_ID / TINA_TOKEN not set, skipping the Tina admin build.');
}
run('npx astro build');
