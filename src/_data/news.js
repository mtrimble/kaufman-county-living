const Parser = require('rss-parser');

const parser = new Parser({
  timeout: 15000,
  headers: { 'User-Agent': 'KaufmanCountyLiving/1.0 (+https://kaufmancountyliving.com)' }
});

const RSS_FEEDS = [
  { url: 'https://news.google.com/rss/search?q=Kaufman+County+Texas&hl=en-US&gl=US&ceid=US:en', category: 'county' },
  { url: 'https://news.google.com/rss/search?q=Forney+Texas&hl=en-US&gl=US&ceid=US:en', category: 'forney' },
  { url: 'https://news.google.com/rss/search?q=Forney+ISD+Texas&hl=en-US&gl=US&ceid=US:en', category: 'schools' },
  { url: 'https://news.google.com/rss/search?q=Kaufman+ISD+Texas&hl=en-US&gl=US&ceid=US:en', category: 'schools' },
  { url: 'https://news.google.com/rss/search?q=Terrell+Texas+news&hl=en-US&gl=US&ceid=US:en', category: 'terrell' },
  { url: 'https://news.google.com/rss/search?q=Heath+Texas+news&hl=en-US&gl=US&ceid=US:en', category: 'heath' },
  { url: 'https://news.google.com/rss/search?q=Forney+Texas+real+estate&hl=en-US&gl=US&ceid=US:en', category: 'real-estate' }
];

function categorize(title, def) {
  const t = (title || '').toLowerCase();
  if (t.includes('school') || t.includes('isd') || t.includes('education') || t.includes('student') || t.includes('campus')) return 'schools';
  if (t.includes('real estate') || t.includes('home') || t.includes('housing') || t.includes('subdivision') || t.includes('development') || t.includes('builder')) return 'real-estate';
  if (t.includes('crime') || t.includes('police') || t.includes('arrest') || t.includes('sheriff') || t.includes('shooting')) return 'public-safety';
  if (t.includes('road') || t.includes('traffic') || t.includes('txdot') || t.includes('highway') || t.includes('i-20') || t.includes('construction')) return 'infrastructure';
  if (t.includes('business') || t.includes('restaurant') || t.includes('open') || t.includes('retail') || t.includes('company')) return 'business';
  if (t.includes('event') || t.includes('festival') || t.includes('fair') || t.includes('community') || t.includes('celebration')) return 'events';
  return def || 'general';
}

module.exports = async function() {
  const allItems = [];
  const seen = new Set();

  for (const feed of RSS_FEEDS) {
    try {
      const result = await parser.parseURL(feed.url);
      for (const item of (result.items || [])) {
        const title = (item.title || '').trim();
        if (!title) continue;
        const key = title.toLowerCase().replace(/[^a-z0-9]/g, '').substring(0, 60);
        if (seen.has(key)) continue;
        seen.add(key);

        allItems.push({
          title,
          link: item.link || '#',
          pubDate: item.pubDate || item.isoDate || new Date().toISOString(),
          source: item.creator || result.title || feed.category,
          summary: (item.contentSnippet || item.content || '').replace(/<[^>]*>/g, '').substring(0, 220).trim(),
          category: categorize(title, feed.category)
        });
      }
    } catch (err) {
      console.warn(`[news.js] Feed failed: ${feed.url} — ${err.message}`);
    }
  }

  allItems.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
  return allItems.slice(0, 40);
};
