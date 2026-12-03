// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-03T16:59:34.823Z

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
    slug: `scottish-government-confirms-plans-for-debut-bond-sale-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Scottish Government Confirms Plans for Debut Bond Sale by April`,
    summary: `The Scottish government reiterated plans to kick off its first sale of bonds before…`,
    body: [
      `The Scottish government reiterated plans to kick off its first sale of bonds before April.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 3, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-03/scottish-government-confirms-plans-for-debut-bond-sale-by-april`,
  },
  {
    slug: `stock-market-today-bitcoin-slides-on-worries-ai-could-c-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Bitcoin Slides on Worries AI Could Crack Crypto`,
    summary: `Stocks mostly in the red as rebound stalls; Nvidia shares slip as Jensen Huang…`,
    body: [
      `Stocks mostly in the red as rebound stalls; Nvidia shares slip as Jensen Huang testifies`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 3, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-03-2026?mod=rss_markets_main`,
  },
  {
    slug: `jensen-huang-admits-computers-with-nvidia-chips-may-hav-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Jensen Huang admits computers with Nvidia chips may have been smuggled to China`,
    summary: `CEO testifying publicly for the first time since reinstatement, with lawmakers pressing him on affair with alleged Chinese…`,
    body: [
      `CEO testifying publicly for the first time since reinstatement, with lawmakers pressing him on affair with alleged Chinese spy`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 3, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-nvidia-jensen-huang-testify-ai-chip-exports/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
