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
                title={t.beginnings}
                titleAm="መጀመሪያ"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.beginnings)}
              </p>
            </div>
            <div>
              <SectionHeading
                title={t.musicalIdentity}
                titleAm="የሙዚቃ ማንነት"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.identity)}
              </p>
            </div>
            <div>
              <SectionHeading
                title={t.notableWorks}
                titleAm="ታዋቂ ሥራዎች"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.notableWorks)}
              </p>
            </div>
            <div>
              <SectionHeading
                title={t.connection}
                titleAm="ከአድማጮች ጋር ትስስር"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.connection)}
              </p>
            </div>
            <div>
              <SectionHeading
                title="Catalogue Notes"
                titleAm="የካታሎግ ማስታወሻዎች"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.catalogueNotes)}
              </p>
            </div>
            <div>
              <SectionHeading
                title="Listening Today"
                titleAm="ዛሬ ሙዚቃውን ማግኘት"
                className="mb-6"
              />
              <p className={cn("text-muted leading-relaxed", script)}>
                {bilingual(artist.biography.digitalPresence)}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <SectionHeading
            title={t.careerTimeline}
            titleAm="የሙያ ጊዜ መስመር"
          />
          <ol className="relative border-l border-border ml-3 space-y-10">
            {artist.milestones.map((milestone) => (
              <li key={milestone.year} className="pl-8 relative">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold" />
                <p className="text-xs uppercase tracking-[0.22em] text-gold mb-2">
                  {milestone.year}
                </p>
                <h3 className={cn("font-display text-2xl text-ivory mb-2", script)}>
                  {bilingual(milestone.title)}
                </h3>
                <p className={cn("text-muted leading-relaxed max-w-2xl", script)}>
                  {bilingual(milestone.description)}
                </p>
              </li>
            ))}
          </ol>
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
