"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileOptions = {
  sitekey: string;
  theme: "auto";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": (errorCode: string | number) => boolean;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileField({
  onToken,
  resetVersion,
}: {
  onToken: (token: string) => void;
  resetVersion: number;
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const container = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [scriptError, setScriptError] = useState<string | null>(null);

  useEffect(() => {
    if (!siteKey || !scriptReady || !container.current || !window.turnstile) return;

    // Next Script's onReady fires after api.js is loaded. Render directly here;
    // calling turnstile.ready() caused Cloudflare's pre-load warning in dev.
    const widgetId = window.turnstile.render(container.current, {
      sitekey: siteKey,
      theme: "auto",
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": (errorCode) => {
        onToken("");
        setScriptError(`widget:${errorCode}`);
        if (process.env.NODE_ENV === "development") {
          console.warn("Cloudflare Turnstile widget error:", errorCode);
        }
        return true;
      },
    });

    return () => {
      if (window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [onToken, resetVersion, scriptReady, siteKey]);

  if (!siteKey) {
    return (
      <p className="text-sm text-ethio-red" role="alert">
        Secure form verification is not configured. Please email{" "}
        <a className="underline" href="mailto:info@alemayehuhirpo.com">
          info@alemayehuhirpo.com
        </a>
        .
      </p>
    );
  }

  return (
    <div>
      <Script
        id="cloudflare-turnstile-api"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => setScriptError("script")}
      />
      <div ref={container} aria-label="Spam protection verification" />
      {scriptError ? (
        <p className="mt-2 text-sm text-ethio-red" role="alert">
          {scriptError === "widget:110200"
            ? "Turnstile does not allow localhost yet. Add localhost to this widget’s allowed hostnames in Cloudflare to test locally."
            : scriptError.startsWith("widget:")
              ? "Secure form verification failed. Refresh the page and try again."
              : "Secure verification could not load. Check your connection and try again."}
        </p>
      ) : null}
    </div>
  );
}
