// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-25T20:23:13.490Z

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
    slug: `russia-reopens-crimea-bridge-to-cars-under-temporary-pl-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Russia Reopens Crimea Bridge to Cars Under Temporary Plan`,
    summary: `Russia has resumed road traffic across the Crimea Bridge under temporary traffic arrangements following damage sustained in Ukrainian…`,
    body: [
      `Russia has resumed road traffic across the Crimea Bridge under temporary traffic arrangements following damage sustained in Ukrainian attacks.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 25, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-25/russia-reopens-crimea-bridge-to-passenger-cars-on-temporary-plan`,
  },
  {
    slug: `the-premium-card-war-is-coming-with-a-steep-price-tag-f-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `The Premium Card War Is Coming With a Steep Price Tag for American Express`,
    summary: `Card companies have stepped up their courtship of customers willing to pay $500 or more in annual…`,
    body: [
      `Card companies have stepped up their courtship of customers willing to pay $500 or more in annual fees.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 25, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/finance/the-premium-card-war-is-coming-with-a-steep-price-tag-for-american-express-f94a3bf5?mod=rss_markets_main`,
  },
  {
    slug: `deal-or-no-deal-carney-will-need-to-sell-canadians-on-p-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Deal or no deal: Carney will need to sell Canadians on possible U.S. trade detente`,
    summary: `Negotiators face deadline of Jan. 1, when Trump has threatened to increase tariffs on Canadian cars and impose them on auto…`,
    body: [
      `Negotiators face deadline of Jan.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 24, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-carney-sell-canadians-trade-negotiations-us-trump/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
