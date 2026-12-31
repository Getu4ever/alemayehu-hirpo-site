export type NewsCategory =
  | "release"
  | "tour"
  | "interview"
  | "announcement"
  | "press";

export type NewsArticle = {
  id: string;
  slug: string;
  title: { en: string; am: string };
  excerpt: { en: string; am: string };
  body: { en: string; am: string };
  coverImage: string;
  mediaUrl?: string;
  publishedAt: string | null;
  category: NewsCategory;
  featured?: boolean;
  verified: boolean;
};

/** Built-in seed posts (always available even before Blob posts exist). */
export const seedNewsArticles: NewsArticle[] = [
  {
    id: "new-years-eve-gig-2026",
    slug: "alemayehu-hirpo-new-years-eve-gig-2026",
    title: {
      en: "Ring in the New Year with Alemayehu Hirpo",
      am: "ከአለማየሁ ሂርጶ ጋር አዲሱን ዓመት ይቀበሉ",
    },
    excerpt: {
      en: "Make New Year’s Eve a night for live music. Alemayehu Hirpo is taking the stage for a year-end gig—watch the event reel for the poster and details.",
      am: "የአዲስ ዓመት ዋዜማን በቀጥታ ሙዚቃ ያክብሩ። አለማየሁ ሂርጶ በዓመቱ መጨረሻ ትርኢት መድረክ ላይ ይቀርባል፤ ፖስተሩንና ዝርዝሩን በዝግጅቱ ሪል ይመልከቱ።",
    },
    body: {
      en: `A year is best sent off together—with live music, familiar songs, and the feeling that something new is just around the corner. Alemayehu Hirpo is bringing that spirit to a New Year’s Eve gig as we say goodbye to 2026 and welcome 2027.

Whether you’re coming with friends or making a night of it with family, come ready to celebrate, sing along, and step into the new year on a high note. The event poster and current details are in the reel below; check the post for the latest information before you head out.

Happy New Year, and thank you for making this year’s music and live shows special. See you there!`,
      am: `ዓመትን በቀጥታ ሙዚቃ፣ በሚታወቁ ዜማዎችና አዲስ ጅማሬ በሚያመጣው ተስፋ አብሮ መሸኘት ያስደስታል። አለማየሁ ሂርጶ 2026ን ሸኝተን 2027ን ስንቀበል በአዲስ ዓመት ዋዜማ ትርኢት ይቀርባል።

ከጓደኞችዎ ጋር ይምጡ ወይም ምሽቱን ከቤተሰብዎ ጋር ያሳልፉ፤ ለማክበር፣ አብሮ ለመዘመርና አዲሱን ዓመት በደስታ ለመጀመር ይዘጋጁ። የዝግጅቱ ፖስተርና የተገኙ ዝርዝሮች ከታች ባለው ሪል ላይ አሉ፤ ከመውጣትዎ በፊት የቅርብ ጊዜ መረጃውን ይመልከቱ።

መልካም አዲስ ዓመት! የዘንድሮ ሙዚቃና የቀጥታ ትርኢቶችን ልዩ ስላደረጋችሁ እናመሰግናለን። እዚያ እንገናኝ!`,
    },
    coverImage: "/images/live/alex_live_on_palmy.jpg",
    mediaUrl: "https://www.facebook.com/reel/1609624407859312",
    publishedAt: "2026-12-31",
    category: "announcement",
    featured: true,
    verified: true,
  },
  {
    id: "weekly-club-shows-tour-preparation-2026",
    slug: "alex-live-club-shows-new-album-london-canada-tour",
    title: {
      en: "Live Club Nights While Alex Prepares New Music and Tour Plans",
      am: "አሌክስ አዲስ ሙዚቃና የጉብኝት ዝግጅት ላይ እያለ በክለቦች በቀጥታ ያቀርባል",
    },
    excerpt: {
      en: "Catch Alex every Monday at Palmy Lounge Atlas and every Saturday at Password Lounge as he works on his upcoming album and awaits his promoters’ preparations for tours in London and Canada.",
      am: "አሌክስ በየሰኞው በፓልሚ ላውንጅ አትላስ እና በየቅዳሜው በፓስወርድ ላውንጅ በቀጥታ ያቀርባል። በመጪው አልበሙ ላይ እየሰራ ሲሆን አስተዋዋቂዎቹ ለለንደንና ለካናዳ ጉብኝቶች ዝግጅት እስኪያጠናቅቁ ይጠብቃል።",
    },
    body: {
      en: `Alex is bringing live music to Addis Ababa every week. Join him every Monday at Palmy Lounge Atlas and every Saturday at Password Lounge in Bole.

Between these club performances, Alex is working on his upcoming album. He is also waiting for his promoters to complete preparations for the planned London and Canada tours. Tour dates and further details will be shared once preparations are finalized.

Thank you for supporting Alex’s live shows and new music.`,
      am: `አሌክስ በየሳምንቱ በአዲስ አበባ በቀጥታ ሙዚቃ ያቀርባል። በየሰኞው በፓልሚ ላውንጅ አትላስ፣ በየቅዳሜው ደግሞ በቦሌ በሚገኘው ፓስወርድ ላውንጅ ይቀላቀሉት።

በእነዚህ የክለብ ትርኢቶች መካከል አሌክስ በመጪው አልበሙ ላይ እየሰራ ነው። አስተዋዋቂዎቹም ለታቀዱት የለንደንና የካናዳ ጉብኝቶች ዝግጅት እስኪያጠናቅቁ እየጠበቀ ነው። ዝግጅቱ ሲጠናቀቅ የጉብኝት ቀናትና ተጨማሪ ዝርዝሮች ይገለጻሉ።

የአሌክስን የቀጥታ ትርኢቶችና አዲስ ሙዚቃ ስለምትደግፉ እናመሰግናለን።`,
    },
    coverImage: "/images/artist/alemayehu04.jpeg",
    publishedAt: "2026-12-16",
    category: "announcement",
    verified: true,
  },
  {
    id: "new-album-2026",
    slug: "alemayehu-hirpo-working-on-new-album-2026",
    title: {
      en: "Alemayehu Hirpo Is Working on a New Album",
      am: "አለማየሁ ሂርጶ አዲስ አልበም ላይ እየሰራ ነው",
    },
    excerpt: {
      en: "Fresh studio work is underway. The new album is expected sometime this year — more details to follow.",
      am: "አዲስ የስቱዲዮ ሥራ በሂደት ላይ ነው። አልበሙ በዚህ ዓመት እንደሚወጣ ይጠበቃል — ተጨማሪ ዝርዝር ይከተላል።",
    },
    body: {
      en: `Alemayehu Hirpo is back in the studio, crafting a new album for fans of Ethiopian soul and diaspora music.

The project is still in progress, with writing and recording sessions underway. While a precise release date has not been announced yet, the album is planned for release sometime this year.

Stay tuned to this site, and to Alemayehu’s official channels, for the first singles, artwork, and tour news as they are confirmed.

Thank you for your patience and continued support — the new music is coming.`,
      am: `አለማየሁ ሂርጶ ወደ ስቱዲዮ ተመልሶ ለኢትዮጵያዊ ነፍስ ሙዚቃ እና ለስደተኛ ማህበረሰብ አድናቂዎች አዲስ አልበም እየሰራ ነው።

ፕሮጀክቱ አሁንም በሂደት ላይ ሲሆን የጽሁፍና የቀረጻ ክፍለ ጊዜያት እየተካሄዱ ናቸው። ትክክለኛ የመውጫ ቀን ገና አልተገለጸም፤ አልበሙ ግን በዚህ ዓመት እንደሚለቀቅ ታቅዷል።

የመጀመሪያ ነጠላ ዘፈኖች፣ የሥዕል ሥራ እና የጉብኝት ዜና ሲረጋገጡ በዚህ ድረ-ገጽ እና በአለማየሁ ይፋዊ ቻናሎች ይከታተሉ።

ለትዕግስትዎ እና ቀጣይ ድጋፍዎ እናመሰግናለን — አዲሱ ሙዚቃ በመንገድ ላይ ነው።`,
    },
    coverImage: "/images/artist/alemayehu03.jpeg",
    publishedAt: "2026-11-01",
    category: "release",
    featured: true,
    verified: true,
  },
];

/** @deprecated Prefer getAllNewsArticles() for live + seed posts */
export const newsArticles = seedNewsArticles;

export const NEWS_CATEGORIES: NewsCategory[] = [
  "release",
  "tour",
  "interview",
  "announcement",
  "press",
];

export const NEWS_COVER_OPTIONS = [
  { value: "/images/artist/alemayehu01.jpeg", label: "Portrait 01" },
  { value: "/images/artist/alemayehu02.jpeg", label: "Portrait 02" },
  { value: "/images/artist/alemayehu03.jpeg", label: "Portrait 03" },
  { value: "/images/artist/alemayehu04.jpeg", label: "Portrait 04" },
  { value: "/images/artist/alemayehu05.jpeg", label: "Portrait 05" },
  { value: "/images/artist/alemayehu06.jpeg", label: "Portrait 06" },
  { value: "/images/artist/alemayehu07.jpeg", label: "Portrait 07" },
  { value: "/images/artist/alemayehu08.jpeg", label: "Portrait 08" },
] as const;

export function slugifyNewsTitle(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
