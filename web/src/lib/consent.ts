// Cookiebanner voor Google Analytics en Google Ads (vanilla-cookieconsent v3), volgens
// _standards/CONSENT.md en gelijk met Narwal. Draait alleen als Google Analytics is gekozen in
// Site Settings → Analytics. Umami en Plausible plaatsen geen cookies en vragen dus niets.
//
// - Google laadt pas na "Accept", en alleen op het echte domein.
// - Google Ads heeft een eigen categorie, los te weigeren. De keuze gaat via Consent Mode naar Google.
// - "Cookie Preferences" in de footer opent het voorkeurenvenster (data-cc, geregeld door cookieconsent).
import * as CookieConsent from "vanilla-cookieconsent";

export interface ConsentConfig {
  googleId: string;
  googleAdsId?: string;
  /** Domein van de live site, zonder www. Elders werkt de banner wel, maar meet Google niet. */
  siteHost: string;
}

const loadedIds = new Set<string>();

function syncGoogle({ googleId, googleAdsId, siteHost }: ConsentConfig) {
  if (location.hostname.replace(/^www\./, "") !== siteHost) return;

  const analytics = CookieConsent.acceptedCategory("analytics");
  const ads = !!googleAdsId && CookieConsent.acceptedCategory("ads");
  const allowed = [analytics && googleId, ads && googleAdsId].filter((id): id is string => !!id);
  const w = window as unknown as Record<string, unknown> & { dataLayer?: unknown[] };

  // Ingetrokken: cookieconsent wist de cookies (autoClear). Direct stoppen met meten en herladen,
  // zodat ook het script weg is.
  const revoked = [...loadedIds].filter((id) => !allowed.includes(id));
  if (revoked.length > 0) {
    for (const id of revoked) w[`ga-disable-${id}`] = true;
    location.reload();
    return;
  }

  const added = allowed.filter((id) => !loadedIds.has(id));
  if (added.length === 0) return;

  const dataLayer = (w.dataLayer ??= []);
  // gtag verwacht het arguments-object, geen array
  function gtag(..._args: unknown[]) {
    dataLayer.push(arguments);
  }

  // Consent Mode: zonder toestemming voor advertenties gebruikt ook een aan Google Ads gekoppeld
  // Analytics-account de gegevens daar niet voor.
  const state = (granted: boolean) => (granted ? "granted" : "denied");
  const first = loadedIds.size === 0;
  gtag("consent", first ? "default" : "update", {
    analytics_storage: state(analytics),
    ad_storage: state(ads),
    ad_user_data: state(ads),
    ad_personalization: state(ads),
  });
  if (first) gtag("js", new Date());
  // Voor clicks.ts: kliks horen bij Analytics, niet bij alleen Google Ads
  if (analytics) w.gtag = gtag;
  for (const id of added) {
    loadedIds.add(id);
    gtag("config", id);
  }

  // Eén script is genoeg: gtag.js laadt wat andere ID's nodig hebben zelf bij
  if (first) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(added[0])}`;
    document.head.append(script);
  }
}

const link = (href: string, text: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export function initConsent(config: ConsentConfig) {
  const { googleAdsId } = config;
  return CookieConsent.run({
    // Komt Google Ads erbij, dan vragen we het opnieuw
    revision: googleAdsId ? 2 : 1,
    hideFromBots: false, // anders start hij niet in Playwright-tests
    onConsent: () => syncGoogle(config),
    onChange: () => syncGoogle(config),
    guiOptions: {
      consentModal: { layout: "box", position: "bottom left", equalWeightButtons: true },
      preferencesModal: { layout: "box", equalWeightButtons: true },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: { autoClear: { cookies: [{ name: /^_ga/ }, { name: "_gid" }] } },
      ...(googleAdsId && { ads: { autoClear: { cookies: [{ name: /^_gcl/ }] } } }),
    },
    language: {
      default: "en",
      translations: {
        en: {
          consentModal: {
            title: "Cookies",
            description: googleAdsId
              ? "May we use Google Analytics to see how the site is used, and Google Ads to measure and personalise our ads? Both set cookies and send data to Google."
              : "May we use Google Analytics to see how the site is used? It sets cookies and sends data to Google.",
            acceptAllBtn: "Accept",
            acceptNecessaryBtn: "Reject",
            showPreferencesBtn: "Preferences",
          },
          preferencesModal: {
            title: "Cookie Preferences",
            acceptAllBtn: "Allow all",
            acceptNecessaryBtn: "Necessary only",
            savePreferencesBtn: "Save preferences",
            closeIconLabel: "Close",
            sections: [
              {
                description:
                  'Choose what you allow. You can change this at any time via "Cookie Preferences" at the bottom of every page.',
              },
              {
                title: "Necessary",
                description: "Remembers your choices here. No tracking.",
                linkedCategory: "necessary",
              },
              {
                title: "Analytics",
                description: `Google Analytics shows us how visitors use the site. It sets cookies and sends data to Google. ${link("https://policies.google.com/privacy", "Google privacy policy")}.`,
                linkedCategory: "analytics",
              },
              ...(googleAdsId
                ? [
                    {
                      title: "Advertising",
                      description: `Google Ads shows us which ads lead to a visit or contact, and can show you our ads on other sites. It sets cookies and sends data to Google. ${link("https://policies.google.com/technologies/ads", "How Google uses this data")}.`,
                      linkedCategory: "ads",
                    },
                  ]
                : []),
            ],
          },
        },
      },
    },
  });
}
