// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-29T00:03:07.901Z

export interface NewsItem {
  slug: string;
  source: string;
  sourceUrl: string;
  flag: string;
  market: string;
  tag: string;
  title: string;
  summary: string;
  body: string[];
  date: string;
  readTime: string;
  url: string;
}

export const newsItems: NewsItem[] = [
  {
    slug: `asian-stocks-set-to-advance-as-cuba-concerns-fade-marke-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Asian Stocks Set to Advance as Cuba Concerns Fade: Markets Wrap`,
    summary: `Asian stocks were poised for broad gains as investors looked past the initial fallout from US strikes on Cuba, which sparked a haven-driven dollar rally and weighed on…`,
    body: [
      `Asian stocks were poised for broad gains as investors looked past the initial fallout from US strikes on Cuba, which sparked a haven-driven dollar rally and weighed on commodities.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 28, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-28/stock-market-today-dow-s-p-live-updates`,
  },
  {
    slug: `stock-market-today-cuba-strike-chip-bill-send-nasdaq-lo-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Cuba Strike, Chip Bill Send Nasdaq Lower`,
    summary: `Trump&apos;s decision not to veto legislation weighs on semiconductor…`,
    body: [
      `Trump&apos;s decision not to veto legislation weighs on semiconductor stocks`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 28, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-28-2026?mod=rss_markets_main`,
  },
  {
    slug: `travel-disruptions-deepen-in-the-caribbean-and-beyond-a-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Travel disruptions deepen in the Caribbean and beyond after U.S. attack on Cuba`,
    summary: `Aviation agency projects hours-long delays for many flights headed into the…`,
    body: [
      `Aviation agency projects hours-long delays for many flights headed into the region`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 28, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/world/article-travel-disruptions-caribbean-us-attacks-cuba/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
