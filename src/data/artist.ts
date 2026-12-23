export type SocialLink = {
  id: string;
  label: string;
  url: string | null;
  verified: boolean;
};

export type StreamingLink = {
  id: string;
  label: string;
  url: string | null;
  verified: boolean;
};

export type CareerMilestone = {
  year: string;
  title: { en: string; am: string };
  description: { en: string; am: string };
  verified: boolean;
};

/**
 * Central artist profile.
 * Only fields marked verified:true (or linked to verified sources in docs)
 * should be treated as confirmed public facts.
 */
export const artist = {
  name: {
    en: "Alemayehu Hirpo",
    am: "አለማየሁ ሂርጶ",
  },
  alsoKnownAs: ["Alex Hirpo", "አሌክስ ሂርጶ"],
  tagline: {
    en: "The Sound of Ethiopian Soul.",
    am: "የኢትዮጵያ ነፍስ ድምጽ።",
    provisional: true,
  },
  shortBio: {
    en: "Ethiopian singer and songwriter whose distinctive Amharic voice has moved audiences in Ethiopia and across the diaspora.",
    am: "በኢትዮጵያ እና በስደተኛ ማህበረሰብ ዘንድ በሚያንቀሳቅስ አማርኛ ድምጹ የታወቀ ዘፋኝና የዘፈን ጸሐፊ።",
  },
  homepageGuide: [
    {
      en: "Alemayehu Hirpo, also known as Alex Hirpo, is an Ethiopian singer and songwriter whose work is rooted in Amharic music. His recordings and live performances connect listeners in Ethiopia and across the diaspora through melody, language, and cultural memory.",
      am: "አለማየሁ ሂርጶ፣ አሌክስ ሂርጶ በሚል ስምም የሚታወቀው፣ ሥራው በአማርኛ ሙዚቃ ላይ የተመሠረተ ኢትዮጵያዊ ዘፋኝና የዘፈን ጸሐፊ ነው። ቀረጻዎቹና በቀጥታ የሚያቀርባቸው ትርኢቶች በዜማ፣ በቋንቋና በባህላዊ ትውስታ በኢትዮጵያና በዲያስፖራ ያሉ አድማጮችን ያገናኛሉ።",
    },
    {
      en: "Explore selected releases in Music, watch performances in Videos, and visit Live for club nights and past appearances. This official site brings together Alemayehu Hirpo’s story, music, and updates in English and Amharic.",
      am: "በሙዚቃ ገጽ የተመረጡ ሥራዎችን ያስሱ፣ በቪዲዮዎች ውስጥ ትርኢቶችን ይመልከቱ፣ በቀጥታ ገጽም የክለብ ምሽቶችንና ያለፉ ትርኢቶችን ያግኙ። ይህ ይፋዊ ድረ-ገጽ የአለማየሁ ሂርጶን ታሪክ፣ ሙዚቃና ዜናዎች በእንግሊዝኛና በአማርኛ ያቀርባል።",
    },
  ],
  manifesto: {
    en: "Ethiopian soul is not a style we borrow — it is the language we sing in. From Addis stages to diaspora living rooms, Alemayehu Hirpo carries Amharic melody as memory, celebration, and belonging. This site is the official home for that sound: the records, the nights, the stories still being written.",
    am: "የኢትዮጵያ ነፍስ የምንበደረው ዘይቤ አይደለም — የምንዘፍንበት ቋንቋ ነው። ከአዲስ አበባ መድረኮች እስከ ስደተኛ መኖሪያ ቤቶች፣ አለማየሁ ሂርጶ አማርኛ ዜማን እንደ ማስታወሻ፣ እንደ በዓል እና እንደ ትስስር ይዞ ይመጣል። ይህ ድረ-ገጽ የዚያ ድምጽ ይፋዊ መኖሪያ ነው፡ ቀረጻዎቹ፣ ምሽቶቹ፣ ገና እየተጻፉ ያሉ ታሪኮቹ።",
  },
  biography: {
    introduction: {
      en: "Alemayehu Hirpo — widely known as Alex Hirpo — is an Ethiopian vocalist celebrated for a distinctive singing voice and a catalogue of Amharic songs that have resonated with listeners at home and abroad.",
      am: "አለማየሁ ሂርጶ — በብዙዎች ዘንድ አሌክስ ሂርጶ በመባል የሚታወቅ — በልዩ ድምጹና በአማርኛ ዘፈኖቹ በኢትዮጵያና በውጭ አገር የሚኖሩ አድማጮችን ያነቃቃ ዘፋኝ ነው።",
    },
    beginnings: {
      en: "Born in Merkato, Addis Ababa, Alemayehu Hirpo grew up in Alemgena, Sebeta. His musical training took place at Alemgena Kinet and Kefitegna 5 in Merkato, Addis Ababa. Early in his career, he was affiliated with the band Take 5. Public profiles describe his recording career as beginning in the 1990s, with early album releases that established him among Ethiopian music audiences.",
      am: "አለማየሁ ሂርጶ በአዲስ አበባ መርካቶ ተወልዶ በሰበታ አለምገና አድጓል። የሙዚቃ ሥልጠናውን በአዲስ አበባ መርካቶ በሚገኙት አለምገና ኪነትና ቀፌጠኛ 5 ወስዷል። በሙያው መጀመሪያ ዘመን ከቴክ 5 ባንድ ጋር ተባብሯል። የሕዝብ መገለጫዎች የቀረጻ ሥራው በ1990ዎቹ እንደጀመረና ቀደምት አልበሞቹም በኢትዮጵያ ሙዚቃ አድማጮች ዘንድ እንዳስተዋወቁት ይገልጻሉ።",
    },
    identity: {
      en: "His work is rooted in Ethiopian popular song traditions, with performances and recordings primarily in Amharic. Listeners often associate him with emotionally expressive vocals and melodies that speak to love, longing, and everyday life.",
      am: "ሥራዎቹ በኢትዮጵያ ዘመናዊ የዘፈን ባህል ላይ የተመሠረቱ ሲሆኑ በዋናነት በአማርኛ ይቀርባሉ። አድማጮች ብዙ ጊዜ ከስሜታዊ ድምጽና ከፍቅር፣ ከናፍቆትና ከዕለት ተዕለት ሕይወት ጋር ከሚገናኙ ዜማዎች ጋር ያገናኙታል።",
    },
    notableWorks: {
      en: "A well-documented anchor in Alemayehu Hirpo’s catalogue is Evangadi, the collaborative album credited to Gossaye Tesfaye and Alemayehu Hirpo. Apple Music lists 13 tracks and gives the album a May 1, 2004 date. Track listings connect Alemayehu Hirpo with songs including Bayetware, Yasebshale, Gena Ahune, and Ataker Keri. These credits offer a useful starting point for listeners exploring his recorded work. The selection available on this site includes individual track links alongside album information, so visitors can move from a title or credit to a recording. The catalogue is still being documented, and this biography distinguishes confirmed listings from details that need further verification rather than claiming a complete discography.",
      am: "በአለማየሁ ሂርጶ የሙዚቃ ዝርዝር ውስጥ በሰነድ የተደገፈ ዋና ምሳሌ ኤቫንጋዲ ነው፤ አልበሙ ለጎሳዬ ተስፋዬና ለአለማየሁ ሂርጶ በጋራ ተመዝግቧል። አፕል ሙዚክ 13 ዘፈኖችን ይዘረዝራል፣ የአልበሙንም ቀን ግንቦት 1፣ 2004 ብሎ ያሳያል። የዘፈን ዝርዝሮች አለማየሁ ሂርጶን ከባይተዋር፣ ያስብሻል፣ ገና አሁን እና አታከር ከሪ ጋር ያገናኛሉ። እነዚህ ክሬዲቶች የተቀረጹ ሥራዎቹን ለሚያስሱ አድማጮች ጠቃሚ መነሻ ናቸው። በዚህ ድረ-ገጽ የተመረጡ ዘፈኖች የማዳመጫ አገናኞች ከአልበም መረጃ ጋር ቀርበዋል፤ ጎብኚዎችም ከዘፈን ስም ወይም ክሬዲት ወደ ቀረጻ መሄድ ይችላሉ። የሙዚቃ ዝርዝሩ አሁንም በማረጋገጥ ላይ ስለሆነ፣ ይህ የሕይወት ታሪክ የተረጋገጡ ዝርዝሮችን ከተጨማሪ ማረጋገጫ ከሚፈልጉ ነገሮች ይለያል፣ የተሟላ የሙዚቃ ዝርዝር ነው ብሎም አይገልጽም።",
    },
    connection: {
      en: "Through recordings and performances, Alemayehu Hirpo has remained part of the soundtrack for Ethiopian communities worldwide — a bridge between local musical language and diaspora memory.",
      am: "በቀረጻና በቀጥታ ትርኢቶች አለማየሁ ሂርጶ ለዓለም አቀፍ የኢትዮጵያ ማህበረሰቦች የሙዚቃ ድምጽ ሆኖ ቆይቷል — የአገር ቋንቋንና የስደተኛ ማስታወሻን የሚያገናኝ ድልድይ።",
    },
    catalogueNotes: {
      en: "Song titles do not always appear in exactly the same romanized form across digital catalogues. For example, Yasebshale is also listed as Yasebeshal, and Ataker Keri appears with spelling variations. Release metadata can differ as well, so a date shown by one service may not match another listing. The site presents titles and links used for its selected tracks and notes alternates where helpful. This approach makes the catalogue easier to follow while leaving uncertain details open for confirmation instead of treating every platform entry as identical.",
      am: "በዲጂታል ካታሎጎች ውስጥ የዘፈን ስሞች ሁልጊዜ በተመሳሳይ የላቲን ፊደል አጻጻፍ አይታዩም። ለምሳሌ ያስብሻል እንደ Yasebeshal ሊጻፍ ይችላል፤ አታከር ከሪም የተለያዩ አጻጻፎች አሉት። የልቀት መረጃም ሊለያይ ይችላል፤ በአንድ አገልግሎት የተጻፈ ቀን በሌላ ዝርዝር ከሚታየው ሊለይ ይችላል። ድረ-ገጹ ለተመረጡት ዘፈኖች የሚጠቀምባቸውን ስሞችና አገናኞች ያቀርባል፣ አስፈላጊ ሲሆንም ሌሎች አጻጻፎችን ያሳያል። ይህ አቀራረብ ዝርዝሩን ለመከታተል ቀላል ያደርገዋል፤ ያልተረጋገጡ ዝርዝሮችን ግን እንደ አንድ ዓይነት እውነታ ከመቁጠር ይልቅ ማረጋገጫ እስኪያገኙ ይጠብቃል።",
    },
    digitalPresence: {
      en: "Listeners can find Alemayehu Hirpo’s work through recorded music and video. His artist catalogue is listed on Apple Music, and selected tracks are available on SoundCloud. The official YouTube channel gives viewers another place to find music and performances. This presence across formats helps preserve access to older recordings while making newer performance videos easy to discover. The site brings these routes together with the artist biography, event information, and news, so visitors can move between listening, watching, and learning about the work without relying on a single platform.",
      am: "አድማጮች የአለማየሁ ሂርጶን ሥራ በቀረጻ ሙዚቃና በቪዲዮ ሊያገኙ ይችላሉ። የአርቲስቱ ካታሎግ በአፕል ሙዚክ ላይ ይገኛል፣ የተመረጡ ዘፈኖችም በሳውንድክላውድ ላይ ቀርበዋል። ይፋዊው የዩቲዩብ ቻናል ሙዚቃና ትርኢቶችን ለማግኘት ሌላ መንገድ ይሰጣል። በተለያዩ መልኮች መኖሩ የቆዩ ቀረጻዎችን ለማግኘት ይረዳል፣ አዳዲስ የትርኢት ቪዲዮዎችንም ማግኘት ያቀላል። ድረ-ገጹ እነዚህን መንገዶች ከሕይወት ታሪክ፣ ከዝግጅት መረጃና ከዜና ጋር ያገናኛል፤ ጎብኚዎችም በአንድ መድረክ ብቻ ሳይወሰኑ ማዳመጥ፣ ማየትና ስለ ሥራዎቹ መማር ይችላሉ።",
    },
  },
  images: {
    // Cutout from alemayehu01 for homepage hero
    hero: "/images/hero/alemayehu01-hero.png",
    portrait: "/images/artist/alemayehu01.jpeg",
    about: "/images/artist/alemayehu02.jpeg",
    og: "/images/artist/alemayehu05.jpeg",
    gallery: [
      "/images/artist/alemayehu01.jpeg",
      "/images/artist/alemayehu02.jpeg",
      "/images/artist/alemayehu03.jpeg",
      "/images/artist/alemayehu05.jpeg",
      "/images/artist/alemayehu07.jpeg",
      "/images/artist/alemayehu08.jpeg",
    ],
  },
  social: [
    {
      id: "youtube",
      label: "YouTube",
      url: "https://www.youtube.com/@AlemayehuHirpoET",
      verified: true,
    },
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/alemayehuhirpo2024",
      verified: true,
    },
    {
      id: "soundcloud",
      label: "SoundCloud",
      // Alex Hirpo's artist profile (not a search results page)
      url: "https://soundcloud.com/alemayehu_hirpo",
      verified: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      url: null,
      verified: false,
    },
    {
      id: "tiktok",
      label: "TikTok",
      url: null,
      verified: false,
    },
  ] as SocialLink[],
  streaming: [
    {
      id: "apple-music",
      label: "Apple Music",
      url: "https://music.apple.com/us/artist/alemayehu-hirpo/1449064593",
      verified: true,
    },
    {
      id: "soundcloud",
      label: "SoundCloud",
      url: "https://soundcloud.com/alemayehu_hirpo",
      verified: true,
    },
    {
      id: "youtube",
      label: "YouTube",
      url: "https://www.youtube.com/@AlemayehuHirpoET",
      verified: true,
    },
    {
      id: "spotify",
      label: "Spotify",
      url: null,
      verified: false,
    },
  ] as StreamingLink[],
  contact: {
    bookingEmail: null as string | null,
    mediaEmail: null as string | null,
    generalEmail: null as string | null,
    phone: null as string | null,
    management: null as string | null,
  },
  milestones: [
    {
      year: "1990s",
      title: {
        en: "Career beginnings",
        am: "የሙዚቃ ሥራ መጀመሪያ",
      },
      description: {
        en: "Public artist profiles place the start of his recording career in the 1990s, with consecutive early album releases. Exact titles and dates for those early albums await official confirmation.",
        am: "የሕዝብ መገለጫዎች የቀረጻ ሥራው በ1990ዎቹ እንደጀመረ ይገልጻሉ። የቀደምት አልበሞች ርዕሶችና ቀኖች በይፋዊ መረጃ ይረጋገጣሉ።",
      },
      verified: false,
    },
    {
      year: "2004",
      title: {
        en: "Evangadi album",
        am: "ኤቫንጋዲ አልበም",
      },
      description: {
        en: "Collaborative album Evangadi with Gossaye Tesfaye listed on Apple Music with a May 1, 2004 release date (13 songs). A later catalogue listing also appears under 2018.",
        am: "ከጎሳዬ ተስፋዬ ጋር የተሰራው ኤቫንጋዲ አልበም በአፕል ሙዚክ ላይ በግንቦት 1፣ 2004 የተለቀቀ ሆኖ ተመዝግቧል (13 ዘፈኖች)።",
      },
      verified: true,
    },
    {
      year: "Ongoing",
      title: {
        en: "Digital catalogue presence",
        am: "ዲጂታል ካታሎግ መኖር",
      },
      description: {
        en: "Tracks and artist pages remain available on Apple Music and SoundCloud, keeping the music accessible to new and longtime listeners.",
        am: "ዘፈኖችና የአርቲስት ገጾች በአፕል ሙዚክና በሳውንድክላውድ ላይ ይገኛሉ።",
      },
      verified: true,
    },
  ] as CareerMilestone[],
} as const;

export type Artist = typeof artist;
