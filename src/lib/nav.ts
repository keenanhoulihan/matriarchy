import { getCollection } from 'astro:content';

export async function getNav() {
  const [series, works] = await Promise.all([getCollection('series'), getCollection('works')]);
  const seriesItems = series
    .sort((a, b) => a.data.order - b.data.order)
    .map((s) => {
      const count = works.filter((w) => w.data.series === s.id).length;
      return { href: `/${s.id}`, label: s.data.navLabel, note: count ? `${count} works` : 'Coming soon' };
    });
  return {
    welcome: { href: '/', label: 'Welcome' },
    series: seriesItems,
    after: [
      { href: '/about-the-artist', label: 'About the Artist' },
      { href: '/contact', label: 'Contact the Artist' },
      { href: '/catalog', label: 'Catalog' },
    ],
  };
}
