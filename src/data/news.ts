// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-04T22:17:40.402Z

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
    slug: `us-stocks-tumble-as-ai-trade-jitters-intensify-nvidia-s-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `US Stocks Tumble as AI-Trade Jitters Intensify, Nvidia Slides`,
    summary: `US stocks fell on Friday as tech megacaps slid on uncertainty over the future of the artificial-intelligence buildout and Nvidia Corp. weighed on major…`,
    body: [
      `US stocks fell on Friday as tech megacaps slid on uncertainty over the future of the artificial-intelligence buildout and Nvidia Corp.`,
      `weighed on major indexes.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 4, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-04/futures-slip-on-openai-revenue-worries-looming-us-jobs-report`,
  },
  {
    slug: `stock-market-today-nvidia-shares-lead-renewed-slide-in-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Nvidia Shares Lead Renewed Slide in Tech Stocks`,
    summary: `AI chip giant delays SEC filing; Bitcoin dives below…`,
    body: [
      `AI chip giant delays SEC filing; Bitcoin dives below $50,000`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 4, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-jobs-report-12-04-2026?mod=rss_markets_main`,
  },
  {
    slug: `whats-behind-bank-of-canadas-hawkish-turn-a-new-economi-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `What’s behind Bank of Canada’s hawkish turn? A new economic model and playbook`,
    summary: `The central bank is expected to raise its key rate again on Wednesday as it rethinks its approach to monetary…`,
    body: [
      `The central bank is expected to raise its key rate again on Wednesday as it rethinks its approach to monetary policy`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 4, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-bank-of-canada-interest-rates-forecasting-model-economy-energy-prices/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
