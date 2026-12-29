"use client";

import { useEffect, useState } from "react";
import type { NewsletterSubscriber } from "@/lib/newsletter-store";

export function NewsletterPanel({ secret }: { secret: string }) {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyEmail, setBusyEmail] = useState<string | null>(null);
  const [refreshVersion, setRefreshVersion] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/newsletter/admin", {
        headers: { "x-admin-secret": secret },
        cache: "no-store",
      })
      .then(async (response) => {
        const data = (await response.json()) as {
          subscribers?: NewsletterSubscriber[];
          error?: string;
        };
        if (!response.ok) throw new Error(data.error || "Unable to load subscribers.");
        return data;
      })
      .then((data) => {
        if (active) setSubscribers(data.subscribers ?? []);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load subscribers.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [secret, refreshVersion]);

  function refresh() {
    setError(null);
    setLoading(true);
    setRefreshVersion((version) => version + 1);
  }

  function downloadCsv() {
    const rows = [
      ["Email", "Subscribed at", "Last updated"],
      ...subscribers.map((subscriber) => [
        subscriber.email,
        subscriber.subscribedAt,
        subscriber.updatedAt,
      ]),
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "newsletter-subscribers.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function removeSubscriber(email: string) {
    if (!window.confirm(`Remove ${email} from the newsletter list?`)) return;
    setBusyEmail(email);
    setError(null);
    try {
      const response = await fetch("/api/newsletter/admin", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": secret,
        },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Unable to remove subscriber.");
      setSubscribers((current) => current.filter((subscriber) => subscriber.email !== email));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to remove subscriber.");
    } finally {
      setBusyEmail(null);
    }
  }

  return (
    <section className="space-y-5 border border-border bg-surface/30 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-brass mb-2">
            Newsletter
          </p>
          <h2 className="font-display text-2xl text-ivory">Subscribers</h2>
          <p className="mt-2 text-sm text-muted">
            Subscriber emails are stored by the site and only shown here after admin unlock.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="min-h-10 border border-border px-4 text-xs uppercase tracking-[0.16em] text-muted hover:text-ivory disabled:opacity-50"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={downloadCsv}
            disabled={subscribers.length === 0}
            className="min-h-10 bg-brass px-4 text-xs uppercase tracking-[0.16em] text-charcoal hover:brightness-110 disabled:opacity-50"
          >
            Download CSV
          </button>
        </div>
      </div>

      {error ? <p className="text-sm text-ethio-red" role="alert">{error}</p> : null}
      <p className="text-sm text-muted" aria-live="polite">
        {loading ? "Loading subscribers…" : `${subscribers.length} subscriber${subscribers.length === 1 ? "" : "s"}`}
      </p>
      {!loading && subscribers.length > 0 ? (
        <div className="overflow-x-auto border border-border">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-background text-xs uppercase tracking-[0.14em] text-brass">
              <tr>
                <th scope="col" className="px-4 py-3">Email</th>
                <th scope="col" className="px-4 py-3">Subscribed</th>
                <th scope="col" className="px-4 py-3">Last updated</th>
                <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((subscriber) => (
                <tr key={subscriber.email} className="border-t border-border">
                  <td className="px-4 py-3 text-ivory">{subscriber.email}</td>
                  <td className="px-4 py-3 text-muted">{new Date(subscriber.subscribedAt).toLocaleString()}</td>
                  <td className="px-4 py-3 text-muted">{new Date(subscriber.updatedAt).toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => void removeSubscriber(subscriber.email)}
                      disabled={busyEmail === subscriber.email}
                      className="text-xs uppercase tracking-[0.12em] text-ethio-red hover:underline disabled:opacity-50"
                    >
                      {busyEmail === subscriber.email ? "Removing…" : "Remove"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {!loading && subscribers.length === 0 && !error ? (
        <p className="border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
          No one has subscribed yet.
        </p>
      ) : null}
    </section>
  );
}
