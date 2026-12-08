// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-08T03:57:52.629Z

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
    slug: `nasdaq-futures-rise-as-ai-trade-steadies-oil-dips-marke-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Nasdaq Futures Rise as AI Trade Steadies, Oil Dips: Markets Wrap`,
    summary: `Nasdaq futures edged higher, and Nvidia Corp. shares rallied in overnight trading, as investors reassessed the AI trade after two days of selling fueled by turmoil at the…`,
    body: [
      `Nasdaq futures edged higher, and Nvidia Corp.`,
      `shares rallied in overnight trading, as investors reassessed the AI trade after two days of selling fueled by turmoil at the chipmaker.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 7, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-07/asian-stocks-to-drop-as-nvidia-woes-roil-ai-trade-markets-wrap`,
  },
  {
    slug: `stock-market-news-dec-7-2026-tesla-shares-slide-after-s-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market News Dec. 7, 2026: Tesla Shares Slide After SpaceX Merger Talks End`,
    summary: `Nasdaq drops; Nvidia slumps at start of another testing…`,
    body: [
      `Nasdaq drops; Nvidia slumps at start of another testing week`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 7, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-07-2026?mod=rss_markets_main`,
  },
  {
    slug: `investor-pressure-could-force-barrick-to-sell-pakistan-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Investor pressure could force Barrick to sell Pakistan project after deadly attack, analysts say`,
    summary: `Toronto-based mining company owns half of the copper and gold project in an area threatened by insurgents for…`,
    body: [
      `Toronto-based mining company owns half of the copper and gold project in an area threatened by insurgents for years`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 8, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-barrick-mining-pakistan-attack-reko-diq-project-december-7/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
