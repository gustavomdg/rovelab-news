// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-11-24T01:59:23.115Z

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
    slug: `asian-stocks-jump-as-huangs-return-lifts-ai-trade-marke-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Asian Stocks Jump as Huang’s Return Lifts AI Trade: Markets Wrap`,
    summary: `Asian shares rallied as Jensen Huang’s return to lead Nvidia Corp. revived enthusiasm for the artificial intelligence trade, helping the region’s major chipmakers rebound from last week’s…`,
    body: [
      `Asian shares rallied as Jensen Huang’s return to lead Nvidia Corp.`,
      `revived enthusiasm for the artificial intelligence trade, helping the region’s major chipmakers rebound from last week’s rout.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 23, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-11-23/stock-market-today-dow-s-p-live-updates`,
  },
  {
    slug: `stock-market-news-nov-23-2026-nvidia-stock-surges-as-in-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market News, Nov. 23, 2026: Nvidia Stock Surges as Investors Cheer Jensen Huang&apos;s Return as CEO`,
    summary: `Nasdaq rebounds 6.5% after Friday&#x2019;s…`,
    body: [
      `Nasdaq rebounds 6.5% after Friday&#x2019;s bloodbath`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 23, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-11-23-2026?mod=rss_markets_main`,
  },
  {
    slug: `nvidia-reinstates-jensen-huang-as-ceo-after-trump-inter-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Nvidia reinstates Jensen Huang as CEO after Trump intervention`,
    summary: `Chipmaker’s shares soar as board continues investigation into allegations involving foreign…`,
    body: [
      `Chipmaker’s shares soar as board continues investigation into allegations involving foreign intelligence`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 24, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/technology/article-nvidia-reinstates-jensen-huang-as-ceo-after-trump-intervention/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
