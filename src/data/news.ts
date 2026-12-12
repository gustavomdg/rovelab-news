// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-12T07:22:22.421Z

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
    slug: `serbia-defense-factory-blasts-injure-many-force-evacuat-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Serbia Defense Factory Blasts Injure Many, Force Evacuations`,
    summary: `A series of explosions at a defense factory in Serbia near Belgrade injured scores of people and prompted the evacuation of thousands, an Interior Ministry official…`,
    body: [
      `A series of explosions at a defense factory in Serbia near Belgrade injured scores of people and prompted the evacuation of thousands, an Interior Ministry official said.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 12, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-12/serbia-defense-factory-blasts-injure-many-force-evacuations`,
  },
  {
    slug: `stock-market-news-dec-11-2026-nasdaq-rises-but-stocks-f-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market News, Dec. 11, 2026: Nasdaq Rises, but Stocks Finish Lower for the Week`,
    summary: `Oil slumps on weak…`,
    body: [
      `Oil slumps on weak demand`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 11, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-11-2026?mod=rss_markets_main`,
  },
  {
    slug: `cancelled-condo-projects-leave-pockets-of-wasteland-aro-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Cancelled condo projects leave pockets of wasteland around Toronto, Vancouver in their wake`,
    summary: `Failed development sites are unsettling residents and hurting local…`,
    body: [
      `Failed development sites are unsettling residents and hurting local businesses`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 11, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-condo-graveyard-cancelled-projects-vancouver-toronto/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
