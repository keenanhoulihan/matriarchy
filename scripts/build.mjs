// Builds the Tina admin (at /admin) when Tina Cloud credentials are set,
// then builds the Astro site. If the Tina step fails (no credentials, or the
// branch isn't indexed on Tina Cloud yet), the site still builds without the
// editor, so a Tina problem can never take the website down.
import { execSync } from 'node:child_process';

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

if (process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  try {
    run('npx tinacms build');
  } catch {
    console.warn('\n[build] Tina build failed (see above). Building the site without the /admin editor.\n');
  }
} else {
  console.warn('[build] TINA_CLIENT_ID / TINA_TOKEN not set, skipping the Tina admin build.');
}
run('npx astro build');
