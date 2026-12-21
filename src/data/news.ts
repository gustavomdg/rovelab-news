// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-21T22:21:21.291Z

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
    slug: `best-of-bloomberg-women-money-power-2026-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Best of Bloomberg Women, Money & Power 2026`,
    summary: `Bloomberg's Women, Money and Power returns to London for a third year, bringing together some of the most influential female leaders in business and finance. This special Bloomberg program highlights the event's biggest…`,
    body: [
      `Bloomberg's Women, Money and Power returns to London for a third year, bringing together some of the most influential female leaders in business and finance.`,
      `This special Bloomberg program highlights the event's biggest interviews and panels, as guests debate the future of investing, banking, the role of women as consumers, owners, and CEOs, and the massive reallocation of capital from traditional business to AI.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 21, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/videos/2026-12-21/best-of-bloomberg-women-money-power-2026-video`,
  },
  {
    slug: `stock-market-today-stocks-extend-winning-streak-to-four-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Stocks Extend Winning Streak to Four Days`,
    summary: `Nasdaq advances, but AI jitters…`,
    body: [
      `Nasdaq advances, but AI jitters persist`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 21, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-21-2026?mod=rss_markets_main`,
  },
  {
    slug: `telesat-creditors-set-january-deadline-for-debt-restruc-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Telesat, creditors set January deadline for debt restructuring`,
    summary: `Bondholders agree to defer any enforcement action until after Jan. 18 on US$2-billion of debt that came due in early…`,
    body: [
      `Bondholders agree to defer any enforcement action until after Jan.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 21, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-telesat-bondholders-debt-restructuring-deadline-january-2027/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
