import { defineConfig } from 'astro/config';
import rehypeSara from './src/lib/rehype-sara.mjs';

export default defineConfig({
  site: 'https://sara-houlihan.com',
  trailingSlash: 'ignore',
  markdown: { rehypePlugins: [rehypeSara] },
});
