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
      en: "Born in Merkato to his father, Mr. Hirpo Begna, and his mother, Mrs. Ayelechu Tulu, Alemayehu Hirpo is the third child in his family. After his family built a home and settled in Alemgena (Kenteri), he began his educational journey at Mulugeta Gedle Elementary School, and completed his studies at Sebeta Comprehensive Secondary School.",
      am: "ከአባቱ ከአቶ ሂርጶ ቤኛ እና ከእናቱ ከወ/ሮ አየለች ቱሉ በመርካቶ የተወለደው ለማየሁ ሂርጶ ለቤተሰቡ ሦስተኛ ልጅ ነው። ቤተሰቦቹ ቤት ሰርተው ወደ ዓለም ገና (ኬንቴሪ) ሲገቡ፣ የትምህርት ጉዞውንም በዓለም ገና የመጀመሪያ ደረጃ፣ በሙሉጌታ ገድሌ ሁለተኛ ደረጃ እንዲሁም በሰበታ አጠቃላይ ትምህርት ቤት አጠናቋል።",
    },
    beginnings: {
      en: "As a child, he had a strong ambition to become a soldier. Although his age prevented him from pursuing that dream, life had something different in store for him: leadership in another kind of army — the army of music and the arts. His first major breakthrough came when he represented Alemgena in an artistic competition held in Sebeta. His outstanding performance on stage revealed the remarkable talent that had been waiting to shine within him.",
      am: "በልጅነቱ ወታደር የመሆን ጽኑ ሕልም ቢኖረውም፣ የዕድሜ ሁኔታ ያንን ሕልም ቢያግደውም—ሕይወት ለእርሱ የሌላ ሠራዊት መሪነትን አዘጋጅታ ነበር፡ የሙዚቃ እና የጥበብ ሠራዊት። በወቅቱ በተደረገ የኪነ ጥበብ ውድድር ዓለም ገናን ወክሎ በሰበታ መድረክ ላይ ያስመዘገበው ድል፣ በውስጡ የተዳፈነውን ተሰጥኦ ገሃድ አወጣ።",
    },
    identity: {
      en: "Alemayehu Hirpo was never limited to a single profession or field of talent. Alongside working with his father in the tapestry and upholstery business in Merkato, he also demonstrated his athletic abilities by playing football for ETCOBA’s 'B' team. While his voice had already captivated audiences in Alemgena and Sebeta, Merkato — the place where his roots were firmly planted — began calling him back. When he first performed with a full band on the renowned Kefitegna 5 entertainment stage, the music scene recognized that a new star had arrived. From there, he performed at various nightclubs, gradually building a strong following and earning widespread popularity.",
      am: "አለማየሁ ሂርጶ በአንድ መስክ ብቻ የተወሰነ አልነበረም። ከአባቱ ጋር በመርካቶ ታፒሴሪ ከመሥራት ባሻገር፣ ለኢትኮባ «ቢ» ቡድን እግር ኳስ በመጫወት የሜዳ ላይ ብቃቱንም አሳይቷል። ዓለም ገናን እና ሰበታን በድምፁ ሲያስማርክ የቆየውን አርቲስት፣ እትብቱ የተቀበረባት መርካቶ በናፍቆት ጠራችው። በከፍተኛ 5 ኪነት መድረክ ላይ ለመጀመሪያ ጊዜ በሙሉ ባንድ ድምፁን ሲያሰማ፣ የሙዚቃ ዓለም አዲስ ኮከብ መወለዱን ተረዳ። ከዚያም በተለያዩ የምሽት ክለቦች እየተዘዋወረ ታላቅ ተወዳጅነትን አተረፈ።",
    },
    notableWorks: {
      en: "Recognizing Alemayehu's extraordinary potential, several colleagues and industry professionals helped take his musical career to greater heights. First Album: With the support of his close friend Bisrat Tekle (Toshe), Alemayehu recorded his debut album under Lula Music Publishing. Second Album: Following growing recognition and appreciation from audiences in different countries, he released his second album, 'Nuna Enichawet' (Come, Let's Play), under Meberuk Music Publishing, featuring the popular song 'Hodiye'. Third Album and Collaborative Works: Inspired by Mesfin Tamire, Alemayehu joined other vocalists for 'Teke 5,' and later reunited with Gosaye Tesfaye to produce the hit album 'Evangadi,' arranged by Elias Melka.",
      am: "የለማየሁን አቅም ያስተዋሉ አጋሮች የጥበብ ጉዞውን ወደ ላቀ ደረጃ አሸጋገሩት፦ በመጀመሪያ በወዳጁ ብስራት ተክሌ (ቶሼ) አማካኝነት የመጀመሪያውን አልበም ቀረጸ። ሁለተኛው አልበም «ኑና እንጫወት» «ሆድዬ» የተሰኘውን ተወዳጅ ሥራ ይዞ ወጣ። ሦስተኛው አልበም በመስፍን ታምሬ አነሳሽነት «ቴክ 5» ሲቀጥል፣ ከአርቲስት ጎሳዬ ተስፋዬ ጋር በኤሊያስ መልካ አቀናባሪነት «ኢቫንጋዲ» የተሰኘ የጋራ አልበም አበረከተ።",
    },
    connection: {
      en: "Within Ethiopia, Alemayehu performed extensively across every region. His musical journey also took him internationally to Europe, Israel, the United States, Canada, Egypt, Saudi Arabia, Dubai, Bahrain, and Abu Dhabi.",
      am: "ዓለማየሁ በአገር ውስጥ ከመሃል እስከ አራቱም አቅጣጫ ያልረገጠው ክፍለ አገር አልነበረም። ከውጭም በአውሮፓ፣ እስራኤል፣ አሜሪካ፣ ካናዳ፣ ግብፅ፣ ሳውዲ፣ ዱባይ፣ ባህሬን እና አቡዳቢ የሙዚቃ ድምፁን አስተጋብቷል።",
    },
    catalogueNotes: {
      en: "After recording projects with Dawit Tilahun and Amanuel Yilma, Alemayehu traveled to Norway for an international programme, but due to health complications remained abroad in exile for 19 years. In August 2024, he finally returned home to his homeland, returning to the stage and the major 'Shirgud' concert alongside veteran artists.",
      am: "ከዳዊት ጥላሁን እና ከአማኑኤል ይልማ ጋር ከሰጠራቸው በኋላ ወደ ኖርዌይ ባቀናበት ወቅት በገጠመው የጤና እክል ለ19 ዓመታት በስደት ቆየ። በነሐሴ 2016 ዓ.ም. ለእናት አገሩ ምድር በመመለስ በአዳዲስ ሥራዎቹና «ሽርጉድ» ታላቅ ኮንሰርት ላይ ዳግም ተመለሰ።",
    },
    digitalPresence: {
      en: "Today, Alemayehu continues touring across Ethiopian cities like Arba Minch, Hawassa, Dire Dawa, Wolaita Sodo, and Adama, alongside international performances in Dubai, Bahrain, and Abu Dhabi, while putting the finishing touches on his upcoming album.",
      am: "አሁን ላይ በአገር ውስጥ ወደ አርባ ምንጭ፣ አዋሳ፣ ድሬዳዋ፣ ወላይታ ሶዶ እና አዳማ በመዘዋወር እና በዱባይ፣ ባህሬን እና አቡዳቢ ኮንሰርቶች የልቦችን መማረክ የቀጠለ ሲሆን አዲስ አልበሙን በማጠናቀቅ ላይ ይገኛል።",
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
