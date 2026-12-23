// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-23T20:25:36.935Z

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
    slug: `us-stocks-extend-gains-with-tech-shares-leading-markets-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `US Stocks Extend Gains With Tech Shares Leading: Markets Wrap`,
    summary: `Stocks climbed on Wednesday in a tech-led rally as US economic data showed growth remain strong, even as it supported the case for the Federal Reserve to continue raising interest…`,
    body: [
      `Stocks climbed on Wednesday in a tech-led rally as US economic data showed growth remain strong, even as it supported the case for the Federal Reserve to continue raising interest rates.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 22, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-22/stock-market-today-dow-s-p-live-updates`,
  },
  {
    slug: `stock-market-today-stocks-tick-up-after-trump-casts-unc-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Stocks Tick Up After Trump Casts Uncertainty Over Chip Bill`,
    summary: `PCE inflation comes in slightly higher than…`,
    body: [
      `PCE inflation comes in slightly higher than expected`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 23, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-23-2026?mod=rss_markets_main`,
  },
  {
    slug: `with-too-many-cars-and-not-enough-buyers-stellantiss-wo-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `With too many cars and not enough buyers, Stellantis’s woes reach far beyond Ontario`,
    summary: `Automaker is about to halt assembly at nine North American plants to tackle oversupply and cut…`,
    body: [
      `Automaker is about to halt assembly at nine North American plants to tackle oversupply and cut costs`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 23, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-stellantis-brampton-windsor-auto-plant-jeep-chrysler-fiat/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
