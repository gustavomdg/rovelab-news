// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-30T23:48:23.229Z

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
    slug: `oil-market-braces-for-2027-surplus-after-a-year-beset-b-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Oil Market Braces for 2027 Surplus After a Year Beset by Crises`,
    summary: `As oil prices close out their biggest annual increase in five years, traders are bracing for a 2027 that threatens both oversupply and tumult in equal…`,
    body: [
      `As oil prices close out their biggest annual increase in five years, traders are bracing for a 2027 that threatens both oversupply and tumult in equal measure.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 30, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-30/oil-market-braces-for-2027-surplus-after-a-year-beset-by-crises`,
  },
  {
    slug: `stock-market-today-stocks-continue-slide-as-investors-d-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Stocks Continue Slide as Investors Digest Fed Minutes`,
    summary: `Market was already bracing for more rate increases in…`,
    body: [
      `Market was already bracing for more rate increases in 2027`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 30, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-30-2026?mod=rss_markets_main`,
  },
  {
    slug: `a-construction-company-becomes-a-tsx-star-as-carney-pus-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `A construction company becomes a TSX star as Carney pushes nation building`,
    summary: `Bird’s building division has expanded into defence sector manufacturing facilities, data centres and complex social…`,
    body: [
      `Bird’s building division has expanded into defence sector manufacturing facilities, data centres and complex social infrastructure`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 29, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-bird-construction-tsx-star-carney-pushes-nation-building/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
