import { defineConfig } from 'tinacms';

// Artwork images live in src/assets so Astro can optimize them.
// Content files point at them with a relative path ("../../assets/works/x.jpg");
// Tina's media manager works with "/works/x.jpg". These two helpers translate.
const ASSET_PREFIX = '../../assets/';
const toTina = (v?: string) => (v ? v.replace(ASSET_PREFIX, '/') : v);
const toAstro = (v?: string) => (v ? v.replace(/^\/(?!\.)/, ASSET_PREFIX) : v);
const imageUi = { format: toTina, parse: toAstro };

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const branch = process.env.TINA_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || 'main';

const formattingHelp =
  'Formatting tips: a paragraph that is all italic shows as a signature. A paragraph that is all bold shows as a highlighted statement. A bulleted list written in ALL CAPS shows in the spaced-out capitals style.';

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: 'admin', publicFolder: 'public' },
  media: { tina: { publicFolder: 'src/assets', mediaRoot: '' } },
  schema: {
    collections: [
      {
        name: 'works',
        label: 'Artwork',
        path: 'src/content/works',
        format: 'md',
        ui: {
          filename: { readonly: false, slugify: (v) => slugify(v?.title || 'new-artwork') },
        },
        defaultItem: () => ({ order: 100, detailsComingSoon: false }),
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          {
            type: 'reference',
            name: 'series',
            label: 'Series',
            collections: ['series'],
            required: true,
          },
          {
            type: 'image',
            name: 'image',
            label: 'Photo of the artwork',
            required: true,
            ui: imageUi,
            uploadDir: () => 'works',
          },
          {
            type: 'string',
            name: 'alt',
            label: 'Image description (for screen readers)',
            description: 'One sentence describing what the piece looks like.',
            required: true,
            ui: { component: 'textarea' },
          },
          {
            type: 'number',
            name: 'order',
            label: 'Order in gallery',
            description: 'Lower numbers show first.',
          },
          { type: 'string', name: 'number', label: 'Number label', description: 'Shows as "No. 3". Leave blank for none.' },
          { type: 'string', name: 'translation', label: 'Title translation', description: 'e.g. In French: La famille est un matriarcat' },
          { type: 'string', name: 'subtitle', label: 'Subtitle' },
          { type: 'string', name: 'colorway', label: 'Colorway name', description: 'e.g. pale purple' },
          { type: 'string', name: 'swatch', label: 'Colorway swatch', ui: { component: 'color' } },
          { type: 'string', name: 'subject', label: 'Who it’s about', description: 'e.g. Grandpa Dale and Grandma Mary Lou' },
          { type: 'string', name: 'dims', label: 'Size', description: 'e.g. Unframed 20″ × 16″' },
          { type: 'string', name: 'dedication', label: 'Dedication', description: 'e.g. For Cameron' },
          {
            type: 'boolean',
            name: 'detailsComingSoon',
            label: 'Show "Title and description coming soon"',
          },
          { type: 'rich-text', name: 'body', label: 'Materials and story', isBody: true },
        ],
      },
      {
        name: 'series',
        label: 'Series',
        path: 'src/content/series',
        format: 'md',
        ui: {
          filename: { readonly: false, slugify: (v) => slugify(v?.title || 'new-series') },
          router: ({ document }) => `/${document._sys.filename}`,
        },
        fields: [
          { type: 'string', name: 'title', label: 'Series title', isTitle: true, required: true },
          { type: 'string', name: 'navLabel', label: 'Name in the Series menu', required: true },
          { type: 'number', name: 'order', label: 'Order in the Series menu', required: true },
          {
            type: 'string',
            name: 'intro',
            label: 'One-line intro',
            description: 'Shows under the title, above the artwork.',
            ui: { component: 'textarea' },
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Series statement',
            description: `Shown after the artwork. Leave empty if there is no statement yet. ${formattingHelp}`,
            isBody: true,
          },
        ],
      },
      {
        name: 'welcome',
        label: 'Welcome Page',
        path: 'src/content/pages',
        format: 'md',
        match: { include: 'welcome' },
        ui: { allowedActions: { create: false, delete: false }, router: () => '/' },
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'rich-text', name: 'body', label: 'Welcome message', description: formattingHelp, isBody: true },
        ],
      },
      {
        name: 'about',
        label: 'About the Artist',
        path: 'src/content/pages',
        format: 'md',
        match: { include: 'about' },
        ui: { allowedActions: { create: false, delete: false }, router: () => '/about-the-artist' },
        fields: [
          { type: 'string', name: 'title', label: 'Page title', isTitle: true, required: true },
          { type: 'string', name: 'name', label: 'Name' },
          { type: 'string', name: 'credentials', label: 'Credentials', description: 'e.g. MA, BSN, BMT-CN' },
          { type: 'string', name: 'roles', label: 'Roles line' },
          { type: 'image', name: 'portrait', label: 'Portrait', ui: imageUi },
          { type: 'rich-text', name: 'body', label: 'Bio', isBody: true },
        ],
      },
      {
        name: 'statement',
        label: 'Artist Statement',
        path: 'src/content/pages',
        format: 'md',
        match: { include: 'statement' },
        ui: { allowedActions: { create: false, delete: false }, router: () => '/about-the-artist#statement' },
        fields: [
          { type: 'string', name: 'title', label: 'Section heading', isTitle: true, required: true },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Statement',
            description: `Shown on the About the Artist page, below the bio. ${formattingHelp}`,
            isBody: true,
          },
        ],
      },
      {
        name: 'contact',
        label: 'Contact the Artist',
        path: 'src/content/pages',
        format: 'md',
        match: { include: 'contact' },
        ui: { allowedActions: { create: false, delete: false }, router: () => '/contact' },
        fields: [
          { type: 'string', name: 'title', label: 'Page title', isTitle: true, required: true },
          { type: 'string', name: 'email', label: 'Email' },
          { type: 'string', name: 'linkedin', label: 'LinkedIn URL' },
          { type: 'rich-text', name: 'body', label: 'Intro text', isBody: true },
        ],
      },
    ],
  },
});
