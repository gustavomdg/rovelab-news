// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-16T22:29:07.448Z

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
    slug: `27-best-places-in-the-world-to-visit-in-2027-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `27 Best Places in the World to Visit in 2027`,
    summary: `What makes a trip worth taking? Ask around and answers include solitude and a night on the town, a mountain to climb, or a meal to plan a whole week around. With AI slop shunting people to the same oversubscribed sights…`,
    body: [
      `What makes a trip worth taking?  Ask around and answers include solitude and a night on the town, a mountain to climb, or a meal to plan a whole week around.`,
      `With AI slop shunting people to the same oversubscribed sights and routes, and prices that seem to have no upward bound, taking a chance on travel is risky business.  Justin Ocean, Bloomberg Pursuits Deputy Editor, joins Businessweek Daily with a look at the 27 best places to visit in 2027.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 16, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/videos/2026-12-16/27-best-places-in-the-world-to-visit-in-2027-video`,
  },
  {
    slug: `stock-market-today-stocks-bounce-back-after-two-day-dec-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market Today: Stocks Bounce Back After Two-Day Decline`,
    summary: `Tech-heavy Nasdaq reverses recent losses, jumps…`,
    body: [
      `Tech-heavy Nasdaq reverses recent losses, jumps 1.5%`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 16, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-16-2026?mod=rss_markets_main`,
  },
  {
    slug: `law-professor-sues-rogers-for-runaround-from-customer-s-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Law professor sues Rogers for ‘runaround’ from customer service over broken phone screen`,
    summary: `Company apologizes, says some of the customer’s calls were made outside of regular hours of…`,
    body: [
      `Company apologizes, says some of the customer’s calls were made outside of regular hours of operations`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 16, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/article-law-professor-noel-semple-sues-rogers-customer-service/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
