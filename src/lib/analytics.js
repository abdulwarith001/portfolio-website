import posthog from "posthog-js";

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;

  const key = import.meta.env.VITE_POSTHOG_KEY;
  const host = import.meta.env.VITE_POSTHOG_HOST;

  if (!key || !host) return;

  posthog.init(key, {
    api_host: host,
    person_profiles: "always",
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: true,
  });

  initialized = true;
}

export function trackPageView(pathname, search = "") {
  if (!initialized) return;

  const params = new URLSearchParams(search);
  const ref = params.get("ref")?.trim();

  if (ref) {
    posthog.register({ referral_tag: ref });
    posthog.setPersonProperties(
      { last_referral_tag: ref },
      { initial_referral_tag: ref }
    );
  }

  posthog.capture("$pageview", {
    $current_url: window.location.href,
    path: pathname,
    ...(ref ? { referral_tag: ref } : {}),
  });
}

export function trackEvent(eventName, properties = {}) {
  if (!initialized) return;
  posthog.capture(eventName, properties);
}
