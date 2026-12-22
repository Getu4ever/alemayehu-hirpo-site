"use client";

import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { EventsPageContent } from "./EventsPageContent";
import { useLanguage } from "@/i18n/LanguageProvider";
import { LiveClubNights } from "@/components/events/LiveClubNights";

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
          <LiveClubNights />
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
