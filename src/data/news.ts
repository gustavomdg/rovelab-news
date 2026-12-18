// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-18T19:27:56.510Z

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
    slug: `copper-retreats-after-rally-as-demand-concerns-persist-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Copper Retreats After Rally as Demand Concerns Persist`,
    summary: `Copper edged lower, weighed down by a stronger dollar, expectations of higher US interest rates and concerns over spending on artificial…`,
    body: [
      `Copper edged lower, weighed down by a stronger dollar, expectations of higher US interest rates and concerns over spending on artificial intelligence.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 18, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-18/copper-heads-for-weekly-advance-as-ai-trade-spurs-profit-taking`,
  },
  {
    slug: `stock-market-today-major-indexes-extend-gains-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Major Indexes Extend Gains`,
    summary: `Dow, Nasdaq gain more than 1%; Micron falls after cautious…`,
    body: [
      `Dow, Nasdaq gain more than 1%; Micron falls after cautious guidance`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 18, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-18-2026?mod=rss_markets_main`,
  },
  {
    slug: `beacon-clears-first-hurdle-for-banking-licence-as-it-se-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Beacon clears first hurdle for banking licence as it seeks to become cross-border bank`,
    summary: `Fintech startup aims to make it easier for Canadian newcomers to pay family members’ bills…`,
    body: [
      `Fintech startup aims to make it easier for Canadian newcomers to pay family members’ bills abroad`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 18, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-beacon-banking-licence-canadian-cross-border-bank/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
