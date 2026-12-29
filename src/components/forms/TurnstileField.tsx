"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileOptions = {
  sitekey: string;
  theme: "auto";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

type TurnstileApi = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const DEVELOPMENT_TEST_SITE_KEY = "1x00000000000000000000AA";

export function TurnstileField({
  onToken,
  resetVersion,
}: {
  onToken: (token: string) => void;
  resetVersion: number;
}) {
  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    (process.env.NODE_ENV === "development" ? DEVELOPMENT_TEST_SITE_KEY : "");
  const container = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    if (!siteKey || !scriptReady || !container.current || !window.turnstile) return;

    let active = true;
    let widgetId: string | null = null;
    window.turnstile.ready(() => {
      if (!active || !container.current || !window.turnstile) return;
      widgetId = window.turnstile.render(container.current, {
        sitekey: siteKey,
        theme: "auto",
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    });

    return () => {
      active = false;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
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
        onError={() => setScriptFailed(true)}
      />
      <div ref={container} aria-label="Spam protection verification" />
      {scriptFailed ? (
        <p className="mt-2 text-sm text-ethio-red" role="alert">
          Secure verification could not load. Check your connection and try again.
        </p>
      ) : null}
    </div>
  );
}
