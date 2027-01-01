// AUTO-GENERATED — do not edit by hand. Run: node scripts/fetch-news.mjs
// Last updated: 2027-01-01T21:33:55.746Z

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
    slug: `odd-lots-the-story-of-the-year-that-was-overblown-bloomberg`,
    source: `Bloomberg`,
    sourceUrl: `https://www.bloomberg.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `MARKET`,
    title: `Odd Lots: The Story of the Year That Was Overblown`,
    summary: `What’s the one story that was predicted to be the biggest headline of the year but fizzled out? Tracy Alloway and Joe Weisenthal weigh in on the annual Odd Lots AMA episode. Tune in wherever you get your podcasts…`,
    body: [
      `What’s the one story that was predicted to be the biggest headline of the year but fizzled out?`,
      `Tracy Alloway and Joe Weisenthal weigh in on the annual Odd Lots AMA episode.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Jan 1, 2027`,
    readTime: `2 min read`,
    url: `https://www.bloomberg.com/news/videos/2027-01-01/odd-lots-the-story-of-the-year-that-was-overblown`,
  },
  {
    slug: `hometown-banks-across-america-are-hard-pressed-to-find-wsj`,
    source: `Wall Street Journal`,
    sourceUrl: `https://www.wsj.com`,
    flag: `🇺🇸`,
    market: `United States`,
    tag: `ECONOMY`,
    title: `Hometown Banks Across America Are Hard-Pressed to Find Their Next CEO`,
    summary: `Once coveted for its celebrity-like status, the top job at many regional and community banks is losing candidates to more glamorous areas of…`,
    body: [
      `Once coveted for its celebrity-like status, the top job at many regional and community banks is losing candidates to more glamorous areas of finance.`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Jan 1, 2027`,
    readTime: `2 min read`,
    url: `https://www.wsj.com/finance/banking/hometown-banks-across-america-are-hard-pressed-to-find-their-next-ceo-b4fd1aa2?mod=rss_markets_main`,
  },
  {
    slug: `canada-can-forget-about-a-balanced-trade-deal-under-tru-globe-mail`,
    source: `The Globe and Mail`,
    sourceUrl: `https://www.theglobeandmail.com`,
    flag: `🇨🇦`,
    market: `Canada`,
    tag: `ECONOMY`,
    title: `Canada can forget about a balanced trade deal under Trump`,
    summary: `President’s end-of-the-year duty announcements show the trade war is far from over, and a deal will require tough decisions by the Carney…`,
    body: [
      `President’s end-of-the-year duty announcements show the trade war is far from over, and a deal will require tough decisions by the Carney government`,
      `For furniture and home goods brands operating across Canada and the United States, these macro developments shape the cost environment, consumer confidence, and import logistics — all key inputs heading into the next buying cycle.`,
    ],
    date: `Jan 1, 2027`,
    readTime: `2 min read`,
    url: `https://www.theglobeandmail.com/business/commentary/article-canada-can-forget-about-a-balanced-trade-deal-under-trump/`,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}
