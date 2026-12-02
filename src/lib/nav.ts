import { getCollection } from 'astro:content';

export async function getNavItems() {
  const series = (await getCollection('series')).sort((a, b) => a.data.order - b.data.order);
  return [
    { href: '/', label: 'Welcome' },
    ...series.map((s) => ({ href: `/${s.id}`, label: s.data.navLabel })),
    { href: '/about-the-artist', label: 'About the Artist' },
    { href: '/contact', label: 'Contact the Artist' },
    { href: '/catalog', label: 'Catalog' },
  ];
}
