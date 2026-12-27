"use client";

import { artist } from "@/data/artist";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function AboutContent() {
  const { t, bilingual, locale } = useLanguage();
  const script = locale === "am" ? "amharic" : "";

  return (
    <>
      <section className="section-pad">
        <Container narrow>
          <div className="flag-stripe mb-8 max-w-xs" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <p className="text-xs uppercase tracking-[0.28em] text-brass mb-4">
            {locale === "am" ? "መግለጫ" : "Manifesto"}
          </p>
          <p
            className={cn(
              "font-display text-2xl md:text-3xl leading-snug text-ivory mb-10",
              script,
            )}
          >
            {bilingual(artist.manifesto)}
          </p>
          <div className="hairline mb-10" aria-hidden />
          <p className={cn("text-lg md:text-xl leading-relaxed text-cream/90", script)}>
            {bilingual(artist.biography.introduction)}
          </p>
        </Container>
      </section>

      <section className="section-pad bg-surface">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Childhood Foundations"
                titleAm="የልጅነት መሠረት"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.beginnings)}
              </p>
            </div>
            <div>
              <SectionHeading
                title="Versatility & Merkato"
                titleAm="ሁለገብ ክህሎት እና መርካቶ"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.identity)}
              </p>
            </div>
            <div>
              <SectionHeading
                title="Album Journey & Collaborations"
                titleAm="የአልበም ጉዞ እና የትብብር ስኬቶች"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.notableWorks)}
              </p>
            </div>
            <div>
              <SectionHeading
                title="International Stages"
                titleAm="ከመርካቶ እስከ ዓለም አቀፍ መድረኮች"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.connection)}
              </p>
            </div>
            <div>
              <SectionHeading
                title="19-Year Exile & 2024 Comeback"
                titleAm="የ19 ዓመቱ የስደት ፈተና እና የ2016 ትንሣኤ"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.catalogueNotes)}
              </p>
            </div>
            <div>
              <SectionHeading
                title="Today & Tomorrow"
                titleAm="ዛሬ እና ነገ"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.digitalPresence)}
              </p>
            </div>
          </div>
          <div className="mt-16 border-t border-border pt-12 text-center">
            <p className={cn("font-display text-xl md:text-2xl text-gold max-w-3xl mx-auto italic leading-relaxed", script)}>
              {locale === "am"
                ? "የእርሱ ጉዞ የተሰጥኦ፣ የጽናት፣ የቁርጠኝነት እና ለሙዚቃ የነበረው የማያወላውል ፍቅር ማሳያ ነው — በመርካቶ የጀመረው እና እስከ ዓለም አድረሶ የሚቀጥለው ጉዞ።"
                : "“His journey is a testament to talent, resilience, dedication, and an unwavering love for music — a journey that began in Merkato and continues to reach audiences around the world.”"}
            </p>
          </div>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <SectionHeading
            title="Stage Collaborators & Veteran Artists"
            titleAm="አርቲስት አለማየሁ ሂርጶ መድረክ ከተጋራቸው አርቲስቶች"
          />
          <div className="grid gap-8 md:grid-cols-2 mt-8">
            <div className="border border-border bg-surface/40 p-6">
              <h3 className="font-display text-xl text-gold mb-3">
                {locale === "am" ? "አንጋፋ አርቲስቶች" : "Distinguished Veteran Artists"}
              </h3>
              <p className={cn("text-muted leading-relaxed text-sm", script)}>
                {locale === "am"
                  ? "ዶ/ር ጥላሁን ገሰሰ፣ ዶ/ር አሊ ቢራ፣ መሃሙድ አህመድ፣ አለማየሁ እሸቴ፣ ታምራት ሞላ፣ ቴድሮስ ታደሰ፣ አረጋኸኝ ወራሽ፣ ተፈራ ነጋሽ፣ ተሾመ ወልዴ፣ አስቴር አወቀ፣ እጅጋየሁ ሺባባው (ጂጂ)፣ ሀመልማል አባተ፣ ህብስት ጥሩነህ፣ ፍቅረ አዲስ ነቃ ጥበብ፣ አለም ከበደ፣ ንዋይ ደበበ፣ ኤፍሬም ታምሩ፣ ተስፋዬ ካሳ፣ ግርማ ተፈራ፣ ሃይልዬ ታደሰ፣ ፋሲካ ዲሚትሪ፣ አዳነ ተካ፣ ከበደ አጃሞ፣ አበበ ተካ፣ ሀይለየሱስ ግርማ፣ ታደሰ ሳሮ"
                  : "Dr. Tilahun Gessesse, Dr. Ali Birra, Mahmoud Ahmed, Alemayehu Eshete, Tamrat Mola, Tewodros Tadesse, Aregahegn Werash, Tefera Negash, Teshome Wolde, Aster Aweke, Ejigayehu Shibabaw (Gigi), Hamelmal Abate, Hibist Tiruneh, Fikre Addis Neka Tibeb, Alem Kebede, Nway Debebe, Ephrem Tamiru, Tesfaye Kassa, Girma Tefera, Haylie Tadesse, Fasika Dimitri, Adane Teka, Kebede Ajamo, Abebe Teka, Haileyesus Girma, Tadesse Saro"}
              </p>
            </div>
            <div className="border border-border bg-surface/40 p-6">
              <h3 className="font-display text-xl text-gold mb-3">
                {locale === "am" ? "የዘመኑና የወጣት አርቲስቶች" : "Contemporary & Emerging Artists"}
              </h3>
              <p className={cn("text-muted leading-relaxed text-sm", script)}>
                {locale === "am"
                  ? "ላፎንቴን፣ ጎሳዬ ተስፋዬ፣ አብዱ ኪያር፣ ማዲንጎ አፈወርቅ፣ ይርዳው ጤናው፣ እዮብ መኮንን፣ ታምራት ደስታ፣ ጥበቡ ወርቅዬ፣ እንዳለ አድምቄ፣ ጌዲዮን ዳንኤል፣ ሃይማኖት ግርማ፣ ትግስት አፈወርቅ፣ አሚር ዳኦድ፣ ትንሳኤ ጎበና፣ ሳምቮድ ሳሚ እና ሌሎችም በርካታ ወጣት የኪነ ጥበብ ባለሙያዎች።"
                  : "LaFontaine, Gosaye Tesfaye, Abdu Kiar, Madingo Afework, Yirdaw Tenaw, Eyob Mekonnen, Tamrat Desta, Tibebu Workiye, Endale Adimke, Gideon Daniel, Haymanot Girma, Tigist Afework, Amir Daoud, Tinsae Gobena, Samvod Sami, and many emerging younger-generation Ethiopian artists."}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-pad light-section">
        <Container narrow>
          <SectionHeading
            title={t.pressQuotes}
            titleAm="ፕሬስና ቃለ መጠይቆች"
            light
          />
          <div className="overflow-hidden border border-charcoal/15 bg-charcoal">
            <div className="relative aspect-video">
              <iframe
                title={
                  locale === "am"
                    ? "ከአለማየሁ ሂርጶ ጋር ቃለ መጠይቅ"
                    : "Interview with Alemayehu Hirpo"
                }
                src="https://www.youtube-nocookie.com/embed/_AJGebIsf1U"
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <h3 className={cn("font-display text-xl text-ivory", script)}>
                {locale === "am"
                  ? "ቃለ መጠይቅ ከአለማየሁ ሂርጶ ጋር"
                  : "Interview with Alemayehu Hirpo"}
              </h3>
              <a
                href="https://youtu.be/_AJGebIsf1U"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gold underline decoration-brass underline-offset-4 transition-colors hover:text-gold-soft"
              >
                {locale === "am"
                  ? "በYouTube ላይ ይመልከቱ"
                  : "Watch on YouTube"}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
