"use client";

import Link from "next/link";
import { ExternalLink, Mail, Phone } from "lucide-react";
import { artist } from "@/data/artist";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ContactAside() {
  const { t } = useLanguage();
  const social = artist.social.filter((s) => s.url);
  const streaming = artist.streaming.filter((s) => s.url);

  return (
    <aside className="space-y-10">
      <div>
        <h2 className="font-display text-2xl text-ivory mb-3">{t.bookingCta}</h2>
        <p className="text-muted leading-relaxed">{t.bookingSubtitle}</p>
      </div>

      <div className="relative overflow-hidden border border-brass/35 bg-gradient-to-br from-brass/15 via-surface to-charcoal p-6 sm:p-7">
        <div aria-hidden className="absolute -right-8 -top-10 h-36 w-36 rounded-full border border-gold/15" />
        <p className="relative text-xs uppercase tracking-[0.22em] text-gold">{t.connectEyebrow}</p>
        <h3 className="relative mt-2 font-display text-2xl text-ivory">{t.managementTitle}</h3>
        <div className="relative mt-6 space-y-3">
          <a href="tel:0952023645" className="group flex min-h-14 items-center gap-4 border border-border/70 bg-charcoal/60 px-4 transition-colors hover:border-gold/60">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/10 text-gold"><Phone size={17} /></span>
            <span className="min-w-0"><span className="block text-[10px] uppercase tracking-[0.18em] text-muted">{t.callBookings}</span><span className="mt-0.5 block text-lg font-medium text-ivory group-hover:text-gold">0952023645</span></span>
          </a>
          <a href="mailto:info@alemayehuhirpo.com" className="group flex min-h-14 items-center gap-4 border border-border/70 bg-charcoal/60 px-4 transition-colors hover:border-gold/60">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/10 text-gold"><Mail size={17} /></span>
            <span className="min-w-0"><span className="block text-[10px] uppercase tracking-[0.18em] text-muted">{t.emailTeam}</span><span className="mt-0.5 block break-all text-sm font-medium text-ivory group-hover:text-gold">info@alemayehuhirpo.com</span></span>
          </a>
        </div>
      </div>

      <div className="border border-brass/25 bg-brass/5 p-5">
        <h3 className="text-xs uppercase tracking-[0.22em] text-brass mb-3">
          {t.privacyTitle}
        </h3>
        <p className="text-sm text-muted leading-relaxed mb-3">
          {t.formPrivacyNote}
        </p>
        <Link
          href="/privacy"
          className="text-sm text-brass hover:text-gold transition-colors"
        >
          {t.privacyNav} →
        </Link>
      </div>

      {streaming.length ? (
        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-gold mb-3">
            {t.streaming}
          </h3>
          <ul className="space-y-2">
            {streaming.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ivory/80 hover:text-gold"
                >
                  {link.label} <ExternalLink size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {social.length ? (
        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-gold mb-3">
            {t.social}
          </h3>
          <ul className="space-y-2">
            {social.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ivory/80 hover:text-gold"
                >
                  {link.label} <ExternalLink size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  );
}
