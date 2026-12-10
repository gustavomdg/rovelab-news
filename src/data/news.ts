// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2026-12-10T05:26:54.234Z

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
    slug: `boj-risks-fueling-yen-weakness-as-intervention-worries-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `BOJ Risks Fueling Yen Weakness as Intervention Worries Grow`,
    summary: `The yen risks weakening further against the dollar if the Bank of Japan fails to deliver a hawkish outlook next week, raising the prospect of renewed currency…`,
    body: [
      `The yen risks weakening further against the dollar if the Bank of Japan fails to deliver a hawkish outlook next week, raising the prospect of renewed currency intervention.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 10, 2026`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/articles/2026-12-10/boj-risks-fueling-yen-weakness-as-intervention-worries-grow`,
  },
  {
    slug: `stock-market-news-dec-9-2026-warsh-defends-fed-inflatio-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Stock Market News Dec. 9, 2026: Warsh Defends Fed Inflation Record After Rate Hike`,
    summary: `Stocks pare losses as investors turn focus to central bank&apos;s plans for…`,
    body: [
      `Stocks pare losses as investors turn focus to central bank&apos;s plans for 2027`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 9, 2026`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/livecoverage/fed-meeting-interest-rates-12-09-2026?mod=rss_markets_main`,
  },
  {
    slug: `canadas-rental-vacancy-rate-reaches-1990s-levels-cmhc-r-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Canada’s rental vacancy rate reaches 1990s levels, CMHC report shows`,
    summary: `Despite softer conditions, affordability has yet to improve for many low-income renters, CMHC deputy chief economist…`,
    body: [
      `Despite softer conditions, affordability has yet to improve for many low-income renters, CMHC deputy chief economist says`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Dec 9, 2026`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/investing/personal-finance/article-canadas-rental-vacancy-rate-reaches-1990s-levels-cmhc-report-shows/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
