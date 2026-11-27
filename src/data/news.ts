// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-11-27T23:11:04.045Z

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
    slug: `jailed-brazil-beach-soccer-star-drawn-into-russia-us-sp-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Jailed Brazil Beach Soccer Star Drawn Into Russia-US Spy Dispute`,
    summary: `A Brazilian beach soccer star has become an unlikely bargaining chip in a dispute over an alleged Russian spy who has been sought by both Moscow and…`,
    body: [
      `A Brazilian beach soccer star has become an unlikely bargaining chip in a dispute over an alleged Russian spy who has been sought by both Moscow and Washington.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 27, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-11-27/jailed-brazil-beach-soccer-star-drawn-into-russia-us-spy-dispute`,
  },
  {
    slug: `tech-stocks-jump-as-investors-take-a-break-from-ai-jitt-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Tech Stocks Jump as Investors Take a Break From AI Jitters`,
    summary: `The Nasdaq composite finished its best week since April, while the Dow and S&P 500 also ended the week…`,
    body: [
      `The Nasdaq composite finished its best week since April, while the Dow and S&P 500 also ended the week strong.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 27, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/finance/stocks/stocks-poised-to-end-week-strong-as-investors-take-break-from-ai-jitters-ce6b2846?mod=rss_markets_main`,
  },
  {
    slug: `hoopp-names-shrirang-apte-as-chief-investment-officer-a-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `HOOPP names Shrirang Apte as chief investment officer as Wissell announces retirement`,
    summary: `Leadership change comes as pension plan evolves how it builds its investment…`,
    body: [
      `Leadership change comes as pension plan evolves how it builds its investment portfolio`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Nov 27, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-hoopp-names-shrirang-apte-cio-as-wissell-announces-retirement/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
