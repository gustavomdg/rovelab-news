// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-15T11:48:42.902Z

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
    slug: `rba-sold-nearly-half-of-gold-holdings-first-sale-since-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `RBA Sold Nearly Half of Gold Holdings, First Sale Since 1997`,
    summary: `Australia’s central bank offloaded about 36 metric tons of gold in recent months, a little under half of its holdings, marking its first sale in almost 30…`,
    body: [
      `Australia’s central bank offloaded about 36 metric tons of gold in recent months, a little under half of its holdings, marking its first sale in almost 30 years.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 14, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-14/rba-sold-about-36-tons-of-gold-a-bit-under-half-of-holdings`,
  },
  {
    slug: `stock-market-today-oracle-earnings-give-stock-futures-a-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Oracle Earnings Give Stock Futures a Lift`,
    summary: `Results reassured on AI compute demand from Big…`,
    body: [
      `Results reassured on AI compute demand from Big Tech`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 15, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-15-2026?mod=rss_markets_main`,
  },
  {
    slug: `business-brief-idle-money-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Business Brief: Idle money`,
    summary: `What Ottawa’s deal pays for, what it requires, and who’s…`,
    body: [
      `What Ottawa’s deal pays for, what it requires, and who’s objecting`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 15, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-business-brief-idle-money/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
