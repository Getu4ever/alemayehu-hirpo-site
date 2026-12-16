"use client";

import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { EventsPageContent } from "./EventsPageContent";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function EventsPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow="Performances"
        title="Live"
        titleAccent="Events"
        titleAm="ቀጥታ"
        titleAccentAm="ዝግጅቶች"
        description="Club nights, live band shows, and confirmed stage appearances."
        descriptionAm="የክለብ ምሽቶች፣ ላይቭ ባንድ ትርኢቶች እና የተረጋገጡ መድረክ ትርኢቶች።"
        image="/images/events/palmy-2026-10-22.jpg"
      />
      <section className="section-pad pt-0">
        <Container>
          <section aria-labelledby="weekly-residencies" className="mb-16">
            <div className="mb-8 text-center">
              <p className="text-xs uppercase tracking-[0.24em] text-gold">{t.weeklyAddis}</p>
              <h2 id="weekly-residencies" className="mt-3 font-display text-3xl text-ivory md:text-4xl">{t.liveClubNights}</h2>
              <p className="mt-2 text-muted">{t.weeklyLiveIntro}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden border border-brass/30 bg-charcoal p-8 md:p-10">
                <Image src="/images/live/alex_live_on_palmy.jpg" alt={t.palmyAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="absolute inset-0 -z-20 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/10" />
                <p className="text-xs uppercase tracking-[0.28em] text-gold">{t.everyMondayAddis}</p>
                <h3 className="mt-4 font-display text-4xl text-ivory md:text-5xl">{t.mondayLive}</h3>
                <p className="mt-3 text-xl text-ivory/90">Palmy Lounge Atlas</p>
                <p className="mt-1 text-sm text-muted">Bole Atlas</p>
                <div className="mt-7 h-px w-16 bg-gold" />
                <p className="mt-5 text-sm uppercase tracking-[0.16em] text-brass">{t.alexLiveInHouse}</p>
              </article>
              <article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden border border-brass/30 bg-charcoal p-8 md:p-10">
                <Image src="/images/live/alex_live_on_passage.jpg" alt={t.passageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="absolute inset-0 -z-20 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/10" />
                <p className="text-xs uppercase tracking-[0.28em] text-gold">{t.everySaturdayBole}</p>
                <h3 className="mt-4 font-display text-4xl text-ivory md:text-5xl">{t.saturdayLive}</h3>
                <p className="mt-3 text-xl text-ivory/90">Passage Lounge</p>
                <p className="mt-1 text-sm text-muted">Bole</p>
                <div className="mt-7 h-px w-16 bg-gold" />
                <p className="mt-5 text-sm uppercase tracking-[0.16em] text-brass">{t.alexLiveInHouse}</p>
              </article>
            </div>
          </section>
          <EventsPageContent />
          <div className="reveal-up mt-16 border border-brass/20 bg-surface/40 p-8 text-center md:p-10">
            <div className="flag-stripe mx-auto mb-6 max-w-[5.5rem]" aria-hidden><span /><span /><span /></div>
            <h2 className="mb-3 font-display text-3xl text-ivory">{t.bookingInquiriesTitle}</h2>
            <p className="mx-auto mb-6 max-w-xl text-muted">{t.bookingInquiriesBody}</p>
            <Link href="/contact" className="inline-flex min-h-11 items-center justify-center bg-brass px-6 py-3 text-sm uppercase tracking-wide text-charcoal hover:bg-[#c4a609]">{t.contactForBooking}</Link>
          </div>
        </Container>
      </section>
    </>
  );
}
