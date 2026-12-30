"use client";

import Link from "next/link";
import { AdminGate } from "@/components/admin/AdminGate";
import { FanGalleryPanel } from "@/components/admin/FanGalleryPanel";
import { NewsPanel } from "@/components/admin/NewsPanel";
import { GalleryPanel } from "@/components/admin/GalleryPanel";
import { NewsletterPanel } from "@/components/admin/NewsletterPanel";

const tools = [
  {
    href: "#news-desk",
    title: "Post news",
    body: "Write and publish announcements to the public News page.",
  },
  {
    href: "#newsletter-subscribers",
    title: "Newsletter subscribers",
    body: "View and download the saved newsletter subscriber list.",
  },
  {
    href: "#google-analytics",
    title: "Google Analytics",
    body: "View the site’s Google Analytics stream details and open Analytics.",
  },
  {
    href: "#fan-gallery",
    title: "Fan photo submissions",
    body: "Review, approve, reject, or permanently delete fan gallery uploads.",
  },
  {
    href: "#manage-gallery",
    title: "Manage gallery",
    body: "Categorize, title, and describe official gallery photos.",
  },
  {
    href: "/gallery",
    title: "Public gallery",
    body: "Preview the public gallery in a new tab.",
  },
] as const;

export default function AdminPage() {
  return (
    <AdminGate
      title="Command room"
      description="Private control for Alemayehu’s site — unlock with your admin password to publish news and moderate fan photos."
    >
      {(secret, lock) => (
        <main className="min-h-screen bg-background text-ivory px-4 py-12 sm:px-8">
          <div className="mx-auto max-w-5xl space-y-12">
            <header className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-brass mb-2">
                  Alemayehu Hirpo
                </p>
                <h1 className="font-display text-3xl text-ivory sm:text-4xl">
                  Admin control
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-muted">
                  Publish news, manage fan submissions, and jump to key public
                  pages. Keep this URL private.
                </p>
              </div>
              <button
                type="button"
                onClick={lock}
                className="min-h-10 border border-border px-4 text-xs uppercase tracking-[0.16em] text-muted hover:text-ivory"
              >
                Lock admin
              </button>
            </header>

            <section>
              <h2 className="font-display text-xl text-brass mb-4">Activities</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {tools.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    target={tool.href.startsWith("/") ? "_blank" : undefined}
                    rel={tool.href.startsWith("/") ? "noreferrer" : undefined}
                    className="border border-border bg-surface/40 p-5 transition-colors hover:border-brass/40"
                  >
                    <p className="font-display text-lg text-ivory">{tool.title}</p>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {tool.body}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            <div id="news-desk">
              <NewsPanel secret={secret} />
            </div>

            <div id="newsletter-subscribers">
              <NewsletterPanel secret={secret} />
            </div>

            <section
              id="google-analytics"
              className="space-y-5 border border-border bg-surface/30 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-brass mb-2">
                    Google Analytics
                  </p>
                  <h2 className="font-display text-2xl text-ivory">Web stream</h2>
                </div>
                <a
                  href="https://analytics.google.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-10 inline-flex items-center bg-brass px-4 text-xs uppercase tracking-[0.16em] text-charcoal hover:brightness-110"
                >
                  Open Google Analytics
                </a>
              </div>
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="border border-border p-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-brass">
                    Stream name
                  </dt>
                  <dd className="mt-2 text-sm text-ivory">Alex site</dd>
                </div>
                <div className="border border-border p-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-brass">
                    Stream URL
                  </dt>
                  <dd className="mt-2 break-all text-sm text-ivory">
                    <a
                      href="https://alemayehuhirpo.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-brass/60 underline-offset-4 hover:text-brass"
                    >
                      https://alemayehuhirpo.com/
                    </a>
                  </dd>
                </div>
                <div className="border border-border p-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-brass">
                    Stream ID
                  </dt>
                  <dd className="mt-2 font-mono text-sm text-ivory">16643178158</dd>
                </div>
                <div className="border border-border p-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-brass">
                    Measurement ID
                  </dt>
                  <dd className="mt-2 font-mono text-sm text-ivory">G-T445FYK5FS</dd>
                </div>
              </dl>
            </section>

            <div id="fan-gallery">
              <FanGalleryPanel secret={secret} />
            </div>

            <div id="manage-gallery">
              <GalleryPanel secret={secret} />
            </div>
          </div>
        </main>
      )}
    </AdminGate>
  );
}
