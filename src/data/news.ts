// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-01T05:27:50.021Z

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
    slug: `copper-rises-after-posting-biggest-monthly-decline-in-1-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Copper Rises After Posting Biggest Monthly Decline in 15 Years`,
    summary: `Copper rose as the dollar softened and momentum returned to the artificial intelligence trade, giving the metal a more positive start to December after its worst month since…`,
    body: [
      `Copper rose as the dollar softened and momentum returned to the artificial intelligence trade, giving the metal a more positive start to December after its worst month since 2011.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 1, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-01/copper-rises-after-posting-biggest-monthly-decline-in-15-years`,
  },
  {
    slug: `stock-market-news-nov-30-2026-tech-stocks-keep-moving-h-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market News, Nov. 30, 2026: Tech Stocks Keep Moving Higher`,
    summary: `Nasdaq climbs after last week&apos;s rally, Anthropic shares…`,
    body: [
      `Nasdaq climbs after last week&apos;s rally, Anthropic shares jump`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 30, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-11-30-2026?mod=rss_markets_main`,
  },
  {
    slug: `how-should-you-invest-for-2027-ask-economist-and-market-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `How should you invest for 2027? Ask economist and market strategist David Rosenberg`,
    summary: `On Dec. 3 at 2 p.m. ET, Rosenberg will share his market views for what next year will bring and answer reader questions on how to prepare portfolios right…`,
    body: [
      `On Dec.  3 at 2 p.`,
      `m.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 30, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/investing/markets/article-david-rosenberg-invest-in-2027-reader-questions/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
