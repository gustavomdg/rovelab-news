// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-11-25T23:27:24.710Z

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
    slug: `egypt-road-accident-kills-at-least-31-in-greater-cairo-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Egypt Road Accident Kills at Least 31 in Greater Cairo`,
    summary: `At least 31 people were killed in Greater Cairo after a truck carrying petroleum products caught fire in one Egypt’s deadliest road accidents in…`,
    body: [
      `At least 31 people were killed in Greater Cairo after a truck carrying petroleum products caught fire in one Egypt’s deadliest road accidents in years.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 25, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-11-25/egypt-road-accident-kills-at-least-30-in-greater-cairo`,
  },
  {
    slug: `stock-market-today-stocks-pare-losses-as-tech-selloff-e-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Stocks Pare Losses as Tech Selloff Eases`,
    summary: `Nasdaq tumbles; Nvidia and Micron…`,
    body: [
      `Nasdaq tumbles; Nvidia and Micron slump`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 25, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-11-25-2026?mod=rss_markets_main`,
  },
  {
    slug: `future-of-stellantis-brampton-plant-remains-in-limbo-as-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Future of Stellantis Brampton plant remains in limbo as parties agree to more talks`,
    summary: `Automaker, union, provincial and federal governments discuss plant, which has been sold to armoured vehicle maker…`,
    body: [
      `Automaker, union, provincial and federal governments discuss plant, which has been sold to armoured vehicle maker Roshel`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 25, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-melanie-joly-meeting-with-stellantis-brampton-plant/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
